import { isPassword } from "@/lib/account";
import { db } from "@/lib/server/db";
import { ApiError, bodyOf, passwordOf, reply } from "@/lib/server/http";
import { storedPassword } from "@/lib/server/password";
import { auth } from "@/lib/server/person";

/** POST { current, next }: sets a new password after checking the current one. */
export const POST = (request: Request) =>
  reply(async ({ accountId, email }) => {
    const body = await bodyOf(request);
    const current = storedPassword(email, passwordOf(body.current));
    const digits = passwordOf(body.next);
    if (!isPassword(digits)) throw new ApiError(400, "Check the passwords");
    const next = storedPassword(email, digits);
    const service = await auth();
    const check = await service.signInWithPassword({ email, password: current });
    if (check.error?.status === 429) throw new ApiError(429, "Too many tries");
    if (check.error?.status === 400) throw new ApiError(403, "The current password is wrong");
    if (check.error) throw new Error(check.error.message);

    const { error } = await db().auth.admin.updateUserById(accountId, { password: next });
    if (error) throw new Error(error.message);
    // Sign out everywhere else, then make sure this device stays signed in.
    await service.signOut({ scope: "others" });
    const again = await service.signInWithPassword({ email, password: next });
    if (again.error) throw new Error(again.error.message);
    return { ok: true };
  });

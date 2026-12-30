import { ApiError, bodyOf, emailOf, passwordOf, replyToAnyone } from "@/lib/server/http";
import { storedPassword } from "@/lib/server/password";
import { auth } from "@/lib/server/person";

/** POST { email, password }: signs in. */
export const POST = (request: Request) =>
  replyToAnyone(async () => {
    const body = await bodyOf(request);
    const email = emailOf(body.email);
    const digits = passwordOf(body.password);
    if (!email || !digits) throw new ApiError(401, "Wrong email or password");
    const { error } = await (await auth()).signInWithPassword({ email, password: storedPassword(email, digits) });
    if (error?.status === 429) throw new ApiError(429, "Too many tries");
    // The same reply for both, so nobody can find out which emails have accounts.
    if (error?.status === 400) throw new ApiError(401, "Wrong email or password");
    if (error) throw new Error(error.message);
    return { ok: true };
  });

/** DELETE: logs out on this device. */
export const DELETE = () =>
  replyToAnyone(async () => {
    await (await auth()).signOut({ scope: "local" });
    return { ok: true };
  });

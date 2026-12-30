import { isEmail, isPassword } from "@/lib/account";
import { db } from "@/lib/server/db";
import { ApiError, bodyOf, detailsOf, emailOf, passwordOf, reply, replyToAnyone } from "@/lib/server/http";
import { storedPassword } from "@/lib/server/password";
import { auth } from "@/lib/server/person";
import { removeAllPhotos } from "@/lib/server/photos";

const NUMBER_TAKEN = "23505";

/** POST: creates the account and its profile, then signs the person in. */
export const POST = (request: Request) =>
  replyToAnyone(async () => {
    const body = await bodyOf(request);
    const details = detailsOf(body);
    const email = emailOf(body.email);
    const digits = passwordOf(body.password);
    if (!isEmail(email) || !isPassword(digits)) throw new ApiError(400, "Check the email and password");
    const password = storedPassword(email, digits);

    const accounts = db().auth.admin;
    // Emails are made up, so there is nothing to confirm.
    const { data, error } = await accounts.createUser({ email, password, email_confirm: true });
    if (error?.code === "email_exists") throw new ApiError(409, "This email has an account");
    if (error?.code === "validation_failed") throw new ApiError(400, "Check the email and password");
    if (error || !data.user) throw new Error(error?.message ?? "No account");

    const { id } = data.user;
    const addProfile = () => db().from("profiles").insert({ id, ...details });
    let saved = await addProfile();
    // Two people got the same free number at the same moment.
    if (saved.error?.code === NUMBER_TAKEN) saved = await addProfile();
    if (saved.error) {
      // An account without a profile is of no use, so take it back.
      await accounts.deleteUser(id);
      throw new Error(saved.error.message);
    }

    const signedIn = await (await auth()).signInWithPassword({ email, password });
    if (signedIn.error) throw new Error(signedIn.error.message);
    return { ok: true };
  });

/** PATCH: changes your own name, department, date of birth and phone. */
export const PATCH = (request: Request) =>
  reply(async ({ accountId }) => {
    const { error } = await db().from("profiles").update(detailsOf(await bodyOf(request))).eq("id", accountId);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

/** DELETE: removes your account for good. The database removes everything linked to it. */
export const DELETE = () =>
  reply(async ({ accountId }) => {
    await removeAllPhotos(accountId);
    const { error } = await db().auth.admin.deleteUser(accountId);
    if (error) throw new Error(error.message);
    await (await auth()).signOut({ scope: "local" });
    return { ok: true };
  });

/**
 * Gives the three made-up demo accounts new random 3-digit passwords.
 * Run it with: npm run demo-passwords
 * The passwords are shown once and saved in .env.demo-accounts, which git ignores.
 */
import { randomInt } from "node:crypto";
import { writeFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { storedPassword } from "../lib/server/password.ts";

const FILE = ".env.demo-accounts";
const NUMBERS = ["123", "741", "977"];
const { SUPABASE_URL, SUPABASE_SECRET_KEY } = process.env;
const db = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY, { auth: { persistSession: false } });

const saved = [];
for (const number of NUMBERS) {
  const email = `demo${number}@example.com`;
  const { data, error } = await db.from("profiles").select("id, name").eq("virtual_number", number);
  if (error) throw new Error(error.message);
  if (!data.length) {
    console.log(`Skipped number ${number}: no account has it.`);
    continue;
  }
  const [{ id, name }] = data;
  const found = await db.auth.admin.getUserById(id);
  // Never touch an account that is not one of the demo ones.
  if (found.data.user?.email !== email) {
    console.log(`Skipped number ${number}: it is not a demo account.`);
    continue;
  }
  const digits = String(randomInt(1000)).padStart(3, "0");
  const changed = await db.auth.admin.updateUserById(id, { password: storedPassword(email, digits) });
  if (changed.error) {
    console.log(`${name}: not changed. ${changed.error.message}`);
    process.exitCode = 1;
    continue;
  }
  saved.push(`# ${name}\n${email} ${digits}`);
}
if (saved.length) {
  writeFileSync(FILE, `${saved.join("\n")}\n`);
  console.log(`${saved.join("\n")}\n\nAlso saved in ${FILE}`);
} else {
  console.log("No passwords were changed.");
}

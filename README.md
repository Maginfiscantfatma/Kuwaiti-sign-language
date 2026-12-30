# Virtual reference for Deaf Kuwaitis

A virtual demo of a Civil Service Bureau reference for Deaf citizens, in Arabic and English. It is not an official government site. Built with Next.js.

**No sign is ever made up.** The site shows a real Kuwaiti video when there is one. Otherwise a cartoon person signs it: letters as described by the owner (`data/kuwaitiSteps.ts`, drawn in `data/handShapes.ts`), times with the movements described there (`data/timeSigns.ts`), and every other word spelled letter by letter in Arabic. See `data/clips.ts` for how to add a video.

People create an account with an email and password, then sign in. Use made-up details only. No other screen opens without signing in. Everyone sees only their own profile, requests, projects and test results, and can edit or withdraw what they sent. The manager sees everyone’s as a list, a table or a diagram, and accepts or rejects them with a message. Withdrawn requests stay saved; only deleting an account removes its requests. `lib/server/changes.ts` decides who may change what. A department of “Citizen” means not appointed yet.

Each person can add a profile photo. Only that person and the manager can see it. Photos are in the private Supabase bucket `profile-photos`, and `lib/server/photos.ts` checks who may open one.

To choose the manager: sign up on the site, then in Supabase open Table Editor, `profiles`, and set `is_boss` to true on that row. The site itself cannot change it.

## Run it

1. Copy `.env.example` to `.env.local`.
2. In Supabase, open Project Settings, then API Keys. Copy the **secret key** into `SUPABASE_SECRET_KEY`. Never commit it or show it to anyone.
3. Run:

```
npm install
npm run dev
```

**Before putting this online:** a 3-digit password is easy to guess, emails are not checked and there is no “forgot password” yet. In Supabase, turn off public sign ups, because accounts are made by the site’s server.

Open http://localhost:3000.

## Where things are

- `app/[lang]` – the screens. `lang` is `en` or `ar`.
- `components` – the reusable pieces the screens are built from.
- `data/agencies.ts` – the 17 virtual agencies with their questions, answers and requests.
- `data/levels.ts` – the seven sign language levels.
- `data/kuwaitiSteps.ts` – Kuwaiti letters and times explained in words, in both languages.
- `data/clips.ts` – Kuwaiti signs, and Arabic signs that stand in for missing ones.
- `lib/portalText.ts` – text for these screens in both languages.
- `app/[lang]/samples`, `learn`, `dictionary`, `quiz` – the older practice screens. Nothing links to them, because their signs are made up.
- `data/signs.ts` – topics and signs. Each sign is a hand shape, a place and a movement; the drawing and the instructions both come from these.
- `lib/i18n.ts` – all interface text in both languages.
- `app/api/account` – sign up, sign in, log out, profile changes and deleting an account.
- `lib/server/person.ts` – works out who is signed in. Every saved-data route uses it.
- `components/account` – the sign in, sign up and profile pieces.
- `app/api/portal` – saves and loads requests, projects, test results and staff details in Supabase. Only the server talks to the database.
- `lib/api.ts` – how the screens call those routes.
- `app/api/kuwait-now` – the time and weather in Kuwait City, from [Open-Meteo](https://open-meteo.com/) (free for non-commercial use, CC BY 4.0).
- `proxy.ts` – sends visitors to their language, and to the sign in screen when they are not signed in.
- `Claude.md` – project rules.

## Demo accounts

`npm run demo-passwords` gives the three made-up demo accounts new random passwords. They are saved in `.env.demo-accounts`, which stays on your computer.

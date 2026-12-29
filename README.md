# Virtual reference for Deaf Kuwaitis

A virtual demo of a Civil Service Bureau reference for Deaf citizens, in Arabic and English. It is not an official government site. Built with Next.js.

**No sign is ever made up.** The site shows a Kuwaiti sign first. When there is none, it shows an Arabic Sign Language one and labels it as Arabic. For the trial only, an American Sign Language one comes last, with its own label. When there is none, the site says so. See `data/clips.ts` for how to add one.

Sign in with any invented name and any 3 digits. Numbers 900 to 999 belong to the manager, who opens the review page to accept or reject requests and projects. Everyone else sees only their own. Numbers ending in 0 are not appointed yet.

## Run it

1. Copy `.env.example` to `.env.local`.
2. In Supabase, open Project Settings, then API Keys. Copy the **secret key** into `SUPABASE_SECRET_KEY`. Never commit it or show it to anyone.
3. Run:

```
npm install
npm run dev
```

**Do not put this online yet.** Sign in is only a demo, so anyone can claim any number, including the manager’s. `whoIs` in `lib/server/http.ts` is the one place to change when real sign in is ready.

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
- `app/api/portal` – saves and loads requests, projects, test results and staff details in Supabase. Only the server talks to the database.
- `lib/api.ts` – how the screens call those routes.
- `app/api/asl` – American signs for the trial, from [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:ASL_numbers). `data/americanSigns.ts` lists them. Use `/api/asl?key=number:5` for one sign.
- `app/api/kuwait-now` – the time and weather in Kuwait City, from [Open-Meteo](https://open-meteo.com/) (free for non-commercial use, CC BY 4.0).
- `proxy.ts` – sends visitors to their language.
- `Claude.md` – project rules.

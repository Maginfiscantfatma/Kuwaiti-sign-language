# Ishara

A website for learning Kuwaiti sign language, in English and Arabic. Built with Next.js.

**The signs are made-up samples.** They have not been checked against real Kuwaiti Sign Language. Replace them with signs reviewed by Deaf Kuwaiti signers before anyone uses the site to learn.

## Run it

```
npm install
npm run dev
```

Open http://localhost:3000.

## Where things are

- `app/[lang]` – the screens. `lang` is `en` or `ar`.
- `components` – the reusable pieces the screens are built from.
- `data/signs.ts` – topics and signs. Each sign is a hand shape, a place and a movement; the drawing and the instructions both come from these.
- `lib/i18n.ts` – all interface text in both languages.
- `proxy.ts` – sends visitors to their language.
- `Claude.md` – project rules.

# Open Source Systems

A Next.js 15 App Router landing site for Open Source Systems, with an interactive Three.js / React Three Fiber hero scene.

## Stack
- Next.js + React + TypeScript
- Tailwind CSS v4 with custom design-system CSS
- Three.js, React Three Fiber, Drei
- Supabase Auth sign-in, sign-up, and email-confirmation callback
- Resend planned as the SMTP provider for Supabase Auth after a sender domain is verified

## Local development
```bash
npm install
cp .env.example .env.local
npm run dev
```

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` for Supabase Auth. Configure Resend as Supabase's custom SMTP provider after verifying a sender domain. Never expose secret keys through `NEXT_PUBLIC_*` variables.

This repository is temporarily hosting the OSS website starter. It can later be transferred or moved into the dedicated `open-source-systems` repository.

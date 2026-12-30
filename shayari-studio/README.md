# MuB Shayari Studio

Mobile-first poetry-to-music prompt studio.

## Current MVP
- Paste Urdu, Hindi, Punjabi or English poetry
- Choose Jazz, Classical, Hip-hop, Sufi/Qawwali, Acoustic or Cinematic
- Configure vocal, language, mood and tempo
- Build, copy and download a structured music-generation brief

## Audio generation
The first MVP intentionally does not claim to generate audio. Connect a licensed music-generation provider through a server-side API route before enabling audio generation. Keep provider credentials in Vercel environment variables; never expose API keys in browser code.

## Deploy
Vercel project root directory: `shayari-studio`.
No build step is required for this static MVP.
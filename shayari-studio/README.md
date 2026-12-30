# MuB Shayari Studio

Mobile-first poetry-to-music studio.

## Features
- Urdu/Hindi/Punjabi/English poetry input
- Jazz, Classical, Hip-hop, Sufi/Qawwali, Acoustic and Cinematic genres
- Vocal, language, mood and tempo controls
- Prompt builder, copy and TXT export
- Actual song generation via fal.ai MiniMax Music 2.6
- MP3 playback and provider-hosted download link

## Setup
1. Deploy this folder as the Vercel project root.
2. In Vercel → Project Settings → Environment Variables, add `FAL_KEY` with an API key from https://fal.ai/dashboard/keys.
3. Enable it for Production (and Preview if needed), then redeploy.
4. Test with a short original lyric first.

The API key is read only by server-side functions and is never sent to the browser.

## Provider and cost
The fal.ai model page currently lists MiniMax Music 2.6 at $0.15 per audio. Actual billing, taxes, FX and account availability are determined by fal.ai. Set a low account spend limit and monitor usage.

## Notes
- This MVP sends user-provided lyrics unchanged to the provider (except trimming leading/trailing whitespace).
- The API route does not generate extra lyrics.
- The returned audio URL is hosted by the provider. Add permanent storage (e.g. object storage) before promising long-term song history.
- Check provider terms and rights for your intended distribution before commercial launch.
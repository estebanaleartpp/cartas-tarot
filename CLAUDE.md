# cartas-tarot.com

Tarot readings with Jermar, one tarotista, for Spain and Europe (tiradadecartas.com.ar covers Latam).
Visitors write to her on WhatsApp (wa.me/5493416040882); she agrees price and booking directly.
The site never charges, intermediates or shows prices. Market test: count WhatsApp clicks.

## Rules (always)
- Follow the `nextjs-buenas-practicas` skill and the global CLAUDE.md.
- One agent only, one action at a time. No subagents.
- Short stages, one local commit each (English, one line, no Co-Authored-By). Work on `develop`; push only when asked, never `main`.
- Ask Esteban before generating any content (page copy, FAQs, prompts): show what and wait for the OK.
- No database for now. If needed, only propose SQL.
- Env vars only in `.env.local`; tell Esteban the name and Vercel environments, never load them.
- Don't install dependencies without asking.
- Copy: neutral Spanish with tú, no voseo, no argentinismos, no em dash. Never copy text from TiradaCruz.
- Jermar reads only tarot with tarot cards: no Spanish deck, numerology, oracle or products.
- Every WhatsApp contact shows the paid-service notice; CTAs open WhatsApp directly, with `data-cta=whatsapp_jermar_<origin>`.
- Always promote the TiradaCruz ChatGPT app and link tiradadecartas.com.ar; footer always says "Potenciado por PairProgramming y SEO Programático" with links.
- Analytics and the SEO Programático script load only after cookie consent; use the exact data-site from `generar_snippet`.
- ../TiradaCruz is read-only reference from this repo.

## Stack
- Next.js 16.1.6 (App Router), JavaScript, Tailwind 4, Vercel Hobby (maxDuration 60). No DB.

## Commands
- Dev: `npm run dev` (port 3010; 3002 is reserved for Tontin, never use it) · Build: `npx next build`

## Structure
- `src/app` pages · `src/components` · `src/lib/site.js` (domain, WhatsApp, notices, links: single source)

## Current status
- Stage 1 done: home ported from the cartas-tarot.html design (Downloads) with the real WebP decks; free reading (1/3/5 cards, tarot and Spanish deck), Jermar + ChatGPT band, footer with sister site and "Potenciado por".
- Next: stage 2 copy (home + 4 SEO pages) with Esteban's OK; broker ads on the side rails pending his details.

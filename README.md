# Muft

Free software, courses, scholarships and discounts for students in India. A student answers two questions, and Muft picks five offers.

## How it fits together

```
Sunday 7:47 am   GitHub Action   opens every offer's page, notes changed prices and dates -> data/report.json
Sunday 10:41 am  Claude          reads the report, researches every study area, opens a pull request
You              merge           Vercel rebuilds the site
A student        taps 2 answers  rules shortlist 12 offers -> free AI picks 5 -> server checks them
```

- `data/catalogue.json` is the only place offers live. `public/data.js` is built from it.
- `public/core.js` holds the matching rules. The page and the server share it.
- `lib/muft.js`, `api/` ask the AI. The key stays on the server.
- `scripts/scrape.mjs` checks pages. It obeys robots.txt and never edits the catalogue.
- `WEEKLY.md` is what Claude follows each week.

## Staying inside the free AI limit

Groq's free plan was listed at 100 requests a day per model on 23 December 2026. All apps on one Groq account share it.

- Tapped answers have only 567 combinations, and each AI answer is cached for up to a week. A new deployment starts a fresh cache.
- Typed text can't be cached, so each visitor gets 8 an hour, and 5 questions an hour.
- Questions stop when 30 requests are left, so picking keeps working.
- When the limit is reached, the second model is tried, then the plain rules answer. The student always gets five offers.

The AI can only choose from the shortlist. A reason is dropped if it contains a number that isn't in the offer's record.

## Run it

```
cp .env.example .env    # add your Groq key
npm run dev             # http://localhost:3000
npm test
npm run scrape          # or: npm run scrape nsp googleai
```

## Put it online

1. Push this folder to a GitHub repo.
2. In Vercel, choose Add New > Project and import the repo. Leave the build settings alone.
3. Add `GROQ_API_KEY` under Environment Variables, then deploy. Never commit the key.
4. Open `/api/pick?study=law&needs=notes` on your address. `"source":"ai"` means the AI answered, and `"source":"rules"` means it fell back. `reason` says why.

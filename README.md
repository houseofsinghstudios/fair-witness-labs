# Fair Witness Labs website

Marketing site for fairwitnesslabs.com. Next.js App Router, server components by default, plain CSS, no UI libraries.

## Run it locally

```bash
npm install
npm run dev          # http://localhost:3000
```

## Where things live

| What | Where |
|---|---|
| Brand facts, prices, nav, Stripe link | `src/lib/site.ts` |
| Statistics and their sources | `src/lib/sources.ts` |
| Form fields, labels and error messages | `src/lib/forms/definitions.ts` |
| Form sending (Resend email API) | `src/lib/forms/deliver.ts` |
| Colours, type, spacing (Exhibit design) | `src/app/globals.css` (tokens at the top) |
| Evidence visuals (hero exhibit, session transcript, evidence chain) | `src/components/evidence/` |
| Verify a file page (SHA 256 in the browser, no upload) | `src/app/verify/`, `src/components/verify/` |
| Pages | `src/app/<page>/page.tsx` |
| Shared pieces (buttons, sections, FAQ, citations) | `src/components/ui/` |
| Header, footer, mobile menu | `src/components/layout/` |

Client components (browser JavaScript) are only: the mobile menu (`MainNav.tsx`) and the forms (`SiteForm.tsx`). Everything else renders on the server.

## Environment variables

See `.env.example`. Set them in Vercel, never in this repo.

| Name | Needed for | Required |
|---|---|---|
| `NEXT_PUBLIC_ALLOW_INDEXING` | Lets Google index the site. Leave unset until launch | No |
| `NEXT_PUBLIC_SITE_URL` | Sitemap, canonical links | Yes in production |
| `NEXT_PUBLIC_STRIPE_REPORT_URL` | "Order the Assurance Report" buttons | No (falls back to contact page) |
| `RESEND_API_KEY` | Sending form submissions by email | Yes in production |
| `FORM_TO_EMAIL` | Inbox that receives submissions | Yes |
| `FORM_FROM_EMAIL` | Sender, must be on a domain verified in Resend | Yes |

## Checks before every release

```bash
npm run build && npm start       # in one terminal
npm run test:a11y                # axe, WCAG 2.2 A and AA, every page, desktop and phone
npm run lint:copy                # banned words (compliant, guaranteed, lawsuit proof, illegal...)
```

`test:a11y` needs Playwright: `npm i -g playwright && npx playwright install chromium`, then run with
`NODE_PATH=$(npm root -g) npm run test:a11y`.

Automated tests catch roughly a third of real problems. Also tab through each changed page with the keyboard and listen with VoiceOver.

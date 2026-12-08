# Form spam hardening

Record of the plan. Operational setup lives in [FORMS-AND-EMAIL.md](FORMS-AND-EMAIL.md).

No rate limiter and no new data store. Every form still posts JSON to [`app/api/contact/route.ts`](../app/api/contact/route.ts). A match on a keyword, a token, a disposable domain, or several links returns `{ ok: true }` and does not insert a row or send mail. A consumer mailbox (`gmail.com`, `outlook.com`, and the other providers at the top of [`src/content/spam/domains.txt`](../src/content/spam/domains.txt)) keeps today’s behavior: the row is stored with `payload.blocked` of `public-email`, the visitor is not emailed, and `NOTIFY_BCC` gets the `SPAM:` notice.

```mermaid
flowchart TD
  submit[POST /api/contact]
  honeypot[Honeypot filled]
  checks[Fields, time token, reCAPTCHA]
  publicMail[Consumer mailbox]
  spam[Keyword, token, disposable, or links]
  accept[Insert and notify staff]
  drop[ok true, no row, no mail]
  storeSpam[Store and mail NOTIFY_BCC]
  submit --> honeypot
  honeypot -->|yes| drop
  honeypot -->|no| checks
  checks -->|fail closed| reject[400 or 503 shown on the form]
  checks --> publicMail
  publicMail -->|yes| storeSpam
  publicMail -->|no| spam
  spam -->|yes| drop
  spam -->|no| accept
```

## Lists from the Webpro Astro project

`webpro/public/api/lib/spam-filter.php` and its data files are the source for the list behavior. Kirkco already has the same disposable dump and the same drug and pharmacy tokens. What it lacks is the trusted-domain override and the narrower phrase list.

Do not copy Webpro’s file-based rate limit. That stays out of this plan. Do not copy Webpro’s rule that Gmail and Outlook are never blocked. Kirkco still stores those on the consumer-mailbox path.

### Domains

Three files under `src/content/spam/`:

- `public-domains.txt` — the consumer providers already at the top of [`domains.txt`](../src/content/spam/domains.txt) (`gmail.com` through `mail.com`). A match stays `public-email`: insert the row and call [`notifyBlockedLead`](../src/lib/lead-mail.ts).
- `trusted-domains.txt` — copy Webpro’s `public/api/data/trusted-email-domains.txt`. This is an exclusion list, not a spam bucket. ISP and business hosts on it (Comcast, Zoho, Fastmail, and the rest) are normal leads and go to `NOTIFY_TO`.
- `domains.txt` — disposable domains only. Drop the consumer block at the top. Webpro’s well-known extras at the bottom of its disposable file (`guerrillamail.com`, `mailinator.com`, and the rest) are already at the bottom of Kirkco’s file.

Check order matches Webpro’s `emailUsesDisposableDomain`: consumer bucket first, then if the domain is trusted, do not treat it as disposable even when the disposable file also lists it. Anything else in `domains.txt` is a silent drop. Point [`isPublicEmail`](../src/lib/public-email.ts) at `public-domains.txt` only.

Cache all three files in module scope. They are read from disk on every check today.

### Phrases and tokens

Do not copy the Webpro phrase file as-is. Webpro sells websites, so “we offer janitorial” is a pitch and a cleaning company asking for a site is rare in that wording. Kirkco sells metering, mixing, dispensing, and lubrication equipment. A buyer’s own trade is a lead: “We offer janitorial services and need a dispensing system for our chemicals” must be stored and mailed to sales. A pitch aimed at Kirkco must be dropped.

Write [`keywords.txt`](../src/content/spam/keywords.txt) to that rule. A phrase has to show the sender is offering something to Kirkco (their website, ranking, domain, facility, or inbox), not describing the sender’s own plant. Keep a comment at the top of the file with the buyer vocabulary that must never appear as a bare phrase: metering, mixing, dispensing, polyurethane, epoxy, silicone, lubrication, foam, potting, sealant, mix ratio, mix head, shot size, and equipment cleaning or flushing.

Drop Kirkco’s current bare substrings (`janitorial`, `cleaning service`, `commercial cleaning`, `backlinks`, `link building`, `seo services`, `search engine optimization`, `web design services`, `website redesign`, `google ranking`, `domain expir`). Drop Webpro lines that only fit an agency inbox (`useful for your agency`, `refer the client elsewhere`, `your team can stay focused on seo`, `a good client, but a website`). Drop Webpro lines that match a buyer describing their own company (`we offer janitorial`, `we provide janitorial`, `our janitorial services`, `we offer commercial cleaning`, `we provide commercial cleaning`).

Keep, and prefer, phrases that address Kirkco:

- Site and ranking pitches: `your website is nice but`, `your site is nice but`, `do you need seo`, `seo services for your`, `your google ranking`, `increase your traffic`, `buy backlinks`, `guest post`, `we offer web design`, `we offer website design`, `we can redesign your`, `free homepage design`.
- Domain scams: `your domain is expiring`, `click here to secure`, `secure your domain`, `renew your domain`.
- Facility services pitched at Kirkco, which a buyer does not say: `cleaning services for your`, `do you need a cleaning`, `janitorial services for your`.
- The existing loan, inheritance, crypto, pharmacy, and work-from-home lines. Those are not product inquiries.

Leave [`tokens.txt`](../src/content/spam/tokens.txt) as it is. It already matches Webpro’s token file, and those words are not how someone asks for a meter, mix head, or lube system.

Run phrases and tokens on the contact message and on quote line notes only. Do not scan the person’s name, email, phone, or company. Quote notes are included because that free text is where a pasted pitch lands. Disposable and consumer checks still use the email domain only.

Normalize before matching, following Webpro’s `normalizeSpamText` and `deobfuscateForTokenScan`, plus a zero-width strip Webpro does not have:

- NFKC, strip zero-width and soft-hyphen characters, lowercase, collapse whitespace.
- For tokens only: map `0→o`, `1→i`, `3→e`, `4→a`, `5→s`, `@→a`, then strip remaining non-letters and non-digits except spaces, so `v1agra` and `v.i.a.g.r.a` still match.

On a silent drop, log the reason, form type, and mailbox domain. Do not log the message body. Webpro also logs a 200-character preview; Kirkco’s mail docs forbid logging message bodies, so the preview stays out.

Treat three or more `http://`, `https://`, or `www.` links in the message and quote notes as spam and silent-drop. One link still goes through. Webpro does not do this; it is an addition.

## Honeypots and a time token

Replace `_gotcha` on [`LeadForm`](../src/components/forms/LeadForm.tsx), the quote panel in [`ContactDrawer`](../src/components/layout/ContactDrawer.tsx), and [`QuoteBuilder`](../src/components/quote/QuoteBuilder.tsx). Two empty fields:

- `company_website`, off-screen (`left` far off canvas), `tabIndex={-1}`, `autoComplete="off"`.
- `department`, `hidden` and `display: none` (the second hiding method).

Either value set returns `{ ok: true }` with no row.

Add `FORM_TOKEN_SECRET` (server only). A small `GET /api/form-token?form=` route signs `formType.issuedAt` with HMAC-SHA256 and sends `Cache-Control: no-store`. The contact route checks the signature with a timing-safe compare, checks the form type, and rejects an age under 2 seconds or over 12 hours.

Mint the token when the form is actually visible, not when the site layout mounts. The drawer always mounts both forms, so the drawer passes `active` only for the open panel. Contact, quote, Walther, and Abnox mint on mount. Missing, tampered, too-fast, or expired tokens return a message the form already renders (`Please wait a moment and try again.` or `Refresh the page and try again.`). They do not use the fake success path, so a real lead is not discarded. If `FORM_TOKEN_SECRET` is unset, both routes return 503, same as a missing reCAPTCHA secret.

Reject a `Content-Length` over 32KB before `request.json()`.

## reCAPTCHA

Extend `recaptchaOk` in the contact route. Keep the `0.5` accept threshold. Pass the client IP as `remoteip` on the siteverify request, which Webpro’s `verifyRecaptcha` already does. Also require:

- `hostname` equals the host of `site.url` (`kirkcocorp.com`).
- `action` matches the form: `contact`, `quote`, or `request_a_quote`. [`recaptchaToken`](../src/lib/recaptcha.ts) already turns `request-a-quote` into `request_a_quote`.

On failure, log the score, action, hostname, and Google error codes. Do not log the message, name, or email.

## Confirmation mail

Staff mail is unchanged, including URLs the buyer pasted. In the visitor confirmation only ([`confirmationRecap`](../src/lib/lead-mail.ts)), replace `http` and `www.` URLs with `[link removed]`.

Pass the reCAPTCHA score into `notifyLead`. When a score exists and is under `0.7`, send the staff notification and skip the visitor confirmation. When reCAPTCHA is not configured, keep sending both.

## Docs

Update [`docs/FORMS-AND-EMAIL.md`](FORMS-AND-EMAIL.md): honeypot field names, `FORM_TOKEN_SECRET`, hostname and action checks, the three domain files, Kirkco-tuned phrases scanned only on the message and quote notes, silent drop for keyword, token, disposable domain, and link-density matches, and the unchanged consumer-mailbox path. Update the troubleshooting rows that say every keyword or token match is stored.

# Aligned Within — project rules

Marketing site for Ellie Wheeler, Psy.D. (clinical psychology, San Diego, CA).
Stack: **Next.js 16 App Router · Tailwind CSS v4 · TypeScript · Vercel.**

Design direction is **Sunlit Study**, approved 2026-08-29. Do not introduce a
second visual direction without being asked.

---

## Design tokens

All tokens live in one `@theme` block at the top of `app/globals.css`. Tailwind
turns each into a utility automatically (`--color-gold` → `bg-gold`, `text-gold`,
`border-gold`, `bg-gold/40`; `--font-display` → `font-display`).

**There are no hardcoded colours or font stacks anywhere in the stylesheet, and
new ones must not be added.** If a value is needed that no token covers, add a
token — don't inline a hex.

### Grounds

| Token | Hex | Use |
| --- | --- | --- |
| `--color-paper` | `#fdfbf6` | Main page background |
| `--color-shell` | `#f8f5ee` | Page frame on wide screens |
| `--color-sand` | `#f7f1e6` | Alternate section bands, hero glow |
| `--color-dune` | `#eae0d0` | Deepest light ground, inset panels |

### Rules

| Token | Hex | Use |
| --- | --- | --- |
| `--color-line` | `#d9cebf` | Standard divider |
| `--color-line-soft` | `#cbbfae` | Lighter rule inside lists |

### Type

| Token | Hex | Use |
| --- | --- | --- |
| `--color-ink` | `#3e3428` | Headlines, primary text, footer ground |
| `--color-ink-soft` | `#6e5f4e` | Body copy; **the ground for dark bands** |
| `--color-clay` | `#8a6f5b` | Captions, supporting text |
| `--color-clay-mid` | `#796958` | About-section paragraphs |
| `--color-clay-deep` | `#5f4937` | Reassurance text on the gold band |

### Accents

| Token | Hex | Use |
| --- | --- | --- |
| `--color-gold` | `#dfa35b` | Action colour — buttons, brand mark, consult band |
| `--color-gold-bright` | `#e7b374` | Gold button hover |
| `--color-gold-soft` | `#efc98a` | Focus rings, hero light wash |
| `--color-sage` | `#58726b` | Section labels on light grounds (deepened Dec 2026 from `#6c8c84`) |
| `--color-sage-soft` | `#9db2ad` | Sage variant (legacy; prefer `sage-pale` on dark) |
| `--color-sage-pale` | `#cfe4dc` | **Section labels on any dark ground** |
| `--color-gold-pale` | `#f7e0b0` | **Gold accents on any dark ground** |
| `--color-shadow` | `#754e25` | Warm drop shadow under buttons |

### Type faces

| Token | Family | Use |
| --- | --- | --- |
| `--font-display` | Fraunces 300–500 | Headlines, section titles, pull quotes |
| `--font-body` | Inter 400–600 | Body, nav, buttons, labels |

Both are self-hosted via `next/font/google` in `app/layout.tsx` as variable
fonts. **Never add a Google Fonts `<link>`** — it reintroduces a render-blocking
request and trips `@next/next/no-page-custom-font`.

---

## Standing rules

1. **No full-Ink section bands between the header and the footer.**
   Dark bands in the body of the page use `--color-ink-soft`.
   `--color-ink` is reserved for the footer (and for text).

2. **On any dark ground, accents use the pale tints** — `--color-sage-pale` and
   `--color-gold-pale`. Full-strength `--color-gold` and `--color-sage` cannot
   clear 4.5:1 on `--color-ink-soft` (both land at ~2.8:1). The pale tints clear
   on `ink` *and* `ink-soft`, so they are the single answer for dark bands.

3. **Accessibility target is WCAG AA — 4.5:1 for text, 3:1 for text ≥24px.**
   Measure against the ground the element *actually* sits on, not the page
   background. Three bands are not paper:
   - `.sunlit-services` → `--color-ink-soft`
   - `.sunlit-consult` → `--color-gold`
   - `.sunlit-footer` → `--color-ink`

4. **CSS layering.** `@theme` → `@layer base` → `@layer components` → unlayered
   `prefers-reduced-motion`. Component styles sit in the `components` layer, so a
   Tailwind utility always beats them regardless of specificity. **Build new UI
   with utilities**; use the component layer only for what utilities express
   badly (the hero wash, keyframes, complex grid composition).

5. **Images go through `next/image`.** Portraits live in `public/ellie/`.

6. **Never use an em dash (—) in copy.** This is a hard client rule and it
   covers everything a visitor or a search engine can see: page text, headings,
   link labels, form text, alt text, and the `title`/`description`/OpenGraph
   metadata. Use a comma, a colon, or a second sentence instead. The repo is
   currently clean of em dashes under `app/`, including comments, so
   `npm run lint:dashes` is a meaningful check rather than a noisy one.
   An en dash (–) in a numeric range is fine.

---

## Known accessibility gaps

One remains, on a light ground:

| Element | Pairing | Ratio | Needs |
| --- | --- | --- | --- |
| Consult reassurance text | `clay-deep` on `gold` | 3.82:1 | 4.5:1 |

Sage was deepened in December 2026 (`#6c8c84` → `#58726b`, same hue) at the
client's request, so section labels now pass: 5.03:1 on paper, 4.63:1 on sand.
No sage clears 4.5:1 on gold, so the section label on the gold consultation
band uses ink (5.52:1). A greener "Meadow" sage was explored earlier and not
adopted; it lives in the initial commit.

--- | --- | --- | --- |
| Section labels | `sage` on `paper` | 3.55:1 | 4.5:1 |
| Section labels | `sage` on `sand` | 3.26:1 | 4.5:1 |
| Section labels, consult band | `sage` on `gold` | 1.67:1 | 4.5:1 |
| Consult reassurance text | `clay-deep` on `gold` | 3.82:1 | 4.5:1 |

Everything on the dark bands and all body copy passes. A deeper, greener sage
that clears 4.5:1 on all three light grounds was explored in a "Meadow" variant
and not adopted; it lives in the initial commit if it is ever wanted back.

---

## Routes

- `/` — the homepage: hero, Areas of Focus (`#treatments`), Services
  (`#services`) and the consultation form (`#consultation`).
- `/about`, `/areas-of-focus`, `/my-approach`, `/fees`, `/faq` — content pages, framed by
  `PageShell` in `app/_components/site-chrome.tsx`.
- `/privacy`, `/terms` — policy pages in their own lean `LegalShell`.
- `/robots.txt`, `/sitemap.xml` — generated from `app/robots.ts` and
  `app/sitemap.ts`; both read `NEXT_PUBLIC_SITE_URL`. Add new pages to the
  sitemap.

The header tabs, footer and closing consultation band are shared from
`site-chrome.tsx`; edit the menu in `navItems` there. Services is a homepage
anchor; the other five tabs are pages. The homepage keeps a short Areas of
Focus section (the four areas with element icons) that links to the full
`/areas-of-focus` page, where each area has its own alternating row. Below 1180px the
tabs drop to a second, sideways-scrolling row under the brand.

The services band photo is the client's poppies image, served locally from
`public/images/`.

The design-review routes under `/preview` were removed once the palette and hero
were settled. They are in the initial commit if a future review needs them.

`docs/palette.html` is the client-facing palette reference — open it directly or
publish it. Keep it in step with the `@theme` block when tokens change.

---

## Consultation form

`app/api/contact/route.ts` posts to Resend over its REST API (fetch, no SDK)
and emails `CONTACT_TO_EMAIL`, defaulting to ellie@alignedwithinpsych.com, with
`reply_to` set to the sender so a reply reaches them directly. The notification
template is `app/_emails/inquiry.ts`; it is the one place hardcoded hex values
are correct, because email clients do not support CSS custom properties.

`CONTACT_FROM_EMAIL` is only the envelope sender and must sit on a domain
verified in Resend. It currently uses `updates.thesurgeagency.com`, the
agency's own notification domain, because this is an internal alert rather
than mail to a client's audience. It is not where replies go.

The route answers success **only** when Resend accepts the message. Keep it
that way: on a therapy practice site a false success means someone believes a
private note was delivered when nothing was sent.

**Open question about sensitive information.** The form invites people to
describe what they want support with, so submissions can carry health
information. Two things to confirm before launch, neither of which is a code
change:

1. Confirm the mailbox is covered. alignedwithinpsych.com on Google Workspace
   or Microsoft 365 can be covered by a signed BAA; a consumer account on a
   free tier cannot, whatever the address looks like.
2. Confirm directly with Resend whether a BAA is available on the plan in use.
   Resend is the transit leg, and it holds message content in its logs.

If a BAA is not in place on both legs, the options are to keep the form to
contact details only and move the clinical conversation to a compliant intake
tool, or to move the whole form to a platform that will sign one. Flag this to
the client rather than deciding it here.

---

## Before launch

- **Set `RESEND_API_KEY` in Vercel.** Without it the form returns 503 and
  shows an error; it never reports a false success.
- **Verify a sending domain in Resend** and point `CONTACT_FROM_EMAIL` at it.
  Until then `onboarding@resend.dev` works for testing only.
- **Decide how consultation messages are handled.** See the note below.
- Set `NEXT_PUBLIC_SITE_URL` in Vercel — it backs `metadataBase`, the canonical
  link, and OG tags.
- Footer links to Privacy / Terms / Accessibility have no destination pages.

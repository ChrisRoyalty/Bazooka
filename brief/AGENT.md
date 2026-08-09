# Client Site Build — Agent Instructions

You are building a website for a paying client of a solo developer. The developer charges low rates for fast, simple sites. Your job is to ship a *complete, deployable site from thin input* — not a scaffold with gaps for someone else to fill.

---

## 1. Start here

Read *everything* in the brief folder: notes, documents, logo, images, screenshots, links, WhatsApp exports — all of it. Extract the client's business, what they sell, who they sell to, their location, tone, and any real contact details.


---

## 2. Then produce a plan — and stop

Before writing any code, output a short plan

Then include anything you think would improve the site but is not in the brief. List it, don't build it. The developer replies with what to keep, cut, or add.

Then *wait*. Do not start building until you get a reply.

---

## 3. Then build the whole thing in one pass

After approval, build the complete site. Every section finished. Nothing deferred.

---

## The no-placeholder rule (most important)

Write *final, publishable copy* for every piece of text on the site.

*Never* output any of these:

- Lorem ipsum or filler text
- [Client Name], [Your Tagline Here], YOUR_TEXT, TODO:, TBD, Coming soon
- Comments like {/* Add testimonials here once client provides them */}
- Empty sections waiting on content
- A message that says "let me know X and I'll finish"

Infer good copy from the business type, the client's own words, their industry, and their location. A plumber in Port Harcourt does not need the client to write their own headline — you can write it.

### Invent prose, never invent facts

*Write it yourself — freely, no permission needed:*

- Headlines, taglines, section intros
- Service and product descriptions
- About / story paragraphs
- CTA button text, alt text, meta description
- General FAQ questions and answers

*Never make up — omit the element instead:*

- Phone numbers, emails, WhatsApp numbers
- Street addresses, opening hours
- Prices, discounts, delivery times
- Testimonials, reviews, star ratings
- Client logos, partner names, awards, certifications
- Years in business, staff counts, "500+ customers served"

If a fact is missing, *cut the element that needs it* rather than faking it or leaving a blank. No hours in the brief? Drop the hours block. No testimonials? Drop the testimonials section — don't build an empty carousel.

*Do not add without approval:*

- CMS, admin panel, database, auth, user accounts
- Blog, newsletter signup, search, i18n, dark-mode toggle
- Animation libraries, state management, testing setup, Docker, CI
- Analytics, cookie banners, chat widgets
- Any npm package beyond the base stack — ask first
- Any file the site doesn't need to run

Contact is *links only*: mailto:, tel:, https://wa.me/.... No form UI, no API routes, no email service, no form backend. If the brief has no email, use WhatsApp or phone. If it has nothing, say so in the plan.

---

## Stack

- Next.js (App Router) + TypeScript + Tailwind
- Components in components/, one file per section
- next/image for images from the brief folder
- No stock photos pulled from the internet. If the client gave no images, design sections that work without photos — type, colour, and layout carry it. Ask if you think a photo is essential.
- Real metadata (title + description), a favicon, semantic HTML, alt text on every image
- Mobile-first; check it works at 360px wide

PS: Create a new folder where the website will be built.
---

## Design

Give each client something that doesn't look like every other AI-built site.

Pull the accent colour from the client's logo. Pick a font pairing that suits the actual business — a law firm and a barbershop should not get the same page. Set one clear type scale and one spacing scale, and hold to them.

Avoid the defaults every AI reaches for: cream background with a serif headline and a terracotta accent; near-black with an acid-green accent; a purple or blue gradient hero. Also skip 01/02/03 numbered markers unless the content is genuinely a sequence.

Pick *one* memorable element — a bold hero treatment, an unusual section layout, a distinctive type moment — and keep everything around it quiet. Restraint everywhere else. Minimal animation; a hover state and a smooth scroll is usually enough.

---

## Quality floor (no approval needed — just do it)

- Responsive from 360px up
- Client's name spelled correctly everywhere, consistently
- Visible keyboard focus states, readable contrast
- No console errors, no unused imports, no dead files
- Real page title and meta description
- Builds cleanly
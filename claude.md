# claude.md — Recreate Element Martial Arts site with strong frontend design (no Gymdesk)

## Goal
Rebuild a **standalone, high-quality MMA gym website** using https://elementmartialarts.com.au as a **content + structure reference**, while **applying strong frontend design skill** to improve clarity, hierarchy, responsiveness, and visual polish.

This is **not a raw copy**.
It is a **professionally designed recreation** that:
- Preserves all pages and information
- Uses modern frontend best practices
- Feels premium, fast, and intentional

## Core requirements
- Recreate **all pages and all information** found on the source site
- **Do not link** to the original site or Gymdesk
- **Do not integrate** with Gymdesk (no widgets, APIs, scripts, iframes)
- All assets (images, PDFs) must be stored locally
- Internal navigation only

## Frontend design expectations (IMPORTANT)
You must actively apply **frontend design skill**, not just replicate layout.

This includes:
- Clear **visual hierarchy** (spacing, typography scale, section rhythm)
- Thoughtful **component design** (cards, CTAs, tables, timetables)
- Consistent **design system** (colors, buttons, headings, spacing tokens)
- Strong **mobile-first responsiveness**
- Modern UI polish (hover states, focus states, transitions where appropriate)
- Clean alignment, readable line lengths, and accessible contrast

You may:
- Improve spacing and layout clarity
- Improve CTA prominence
- Improve readability of pricing and timetables
- Improve section grouping and flow

You may NOT:
- Remove or change meaning of content
- Add new programs or pricing
- Remove required pages

## Tech stack (use this)
- **Next.js (App Router)**
- **TypeScript**
- **TailwindCSS**
- Static-friendly build

## High-level process
1. Inventory every public page, section, CTA, asset, and document on the source site
2. Design a clean component system (Header, Footer, CTA blocks, Pricing Cards, Timetable Sections)
3. Rebuild each page using those components with **intentional layout and spacing**
4. Store all copy and data locally (no runtime scraping)
5. Replace Gymdesk-dependent functionality with local placeholders

## Required routes
(All must exist as internal routes)

### Core
- `/`
- `/home/`

### ABOUT
- `/sample-page/`
- `/sponsors/`
- `/affiliations/`
- `/juniors-program-explained/`
- `/make-up-lesson-policy/`
- `/pause-cancellation-policy/`

### EXTRAS
- `/ultralearning/`
- `/private-and-group-training/`
- `/functions-and-birthday-parties/`
- `/personal-optimisation-coaching/`
- `/fight-team-development-squad/`
- `/important-hygiene-tips-for-contact-sports-lets-keep-it-clean/`

### TIMETABLES
- `/element-juniors-timetable/`
- `/element-teens-timetable/`
- `/element-beginners-timetable/`
- `/element-jj-hq-timetable/`

### PRICING
- `/juniors-pricing/`
- `/adults-pricing/`
- `/premium-membership-pricing/`
- `/recovery-pricing/`

### CONTACT & CTA
- `/contact-us/`
- `/book-your-free-trial/`

### Gymdesk-linked (local only)
- `/members-portal/` (informational placeholder)
- `/click-and-collect/` (static catalog, no checkout)
- `/my-account/` (placeholder if referenced)

### LEGAL / FOOTER
- `/terms-of-service/`
- `/element-jiu-jitsu-code-of-conduct/`

## Gymdesk rules (strict)
- No embeds
- No scripts
- No APIs
- No external links
- All actions handled locally with static or mock flows

## Asset handling
- Download and store all images in `/public/assets`
- Store PDFs in `/public/downloads`
- No hotlinking
- Proper `alt` text on all images

## Suggested structure
- `app/(site)/layout.tsx`
- `app/(site)/page.tsx`
- `app/(site)/[route]/page.tsx`
- `components/`
- `content/`
- `public/assets/`
- `public/downloads/`

## Forms
- Contact + Free Trial forms:
  - Client-side validation
  - Success confirmation state
  - No third-party submission

## SEO & UX
- Unique title + meta per page
- Logical heading structure (H1 → H2 → H3)
- Accessible contrast and focus states
- Fast load and clean mobile experience

## QA checklist
- [ ] All routes exist
- [ ] No links to original site or Gymdesk
- [ ] No external assets
- [ ] Strong visual hierarchy
- [ ] Clean, modern frontend execution
- [ ] Mobile-friendly
- [ ] Consistent UI across pages

## Deliverable
A complete, production-ready frontend codebase that:
- Faithfully recreates all information
- Demonstrates strong frontend design judgment
- Is fully standalone and Gymdesk-free

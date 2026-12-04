# MANIFEST — toribo-agency-site (v2, 5 Dec 2026)

Static site for https://toribo.agency. Plain HTML, CSS and JavaScript. No build step, no framework, no server code. Deploy the folder as-is to Vercel.

v2 follows "Toribo Website Design Brief v1 — US Remodeler Landing Page & Site Update Spec". The 360° Business Consultation page is gone; the 5th service is the Remodeler Booked Jobs Program at `/remodelers/`.

## 1. Pages and purpose

| URL | File | Purpose |
|---|---|---|
| `/` | `index.html` | Home: hero, slim "US remodeler?" banner, service explorer, cases, products, company video, project form. "What clients say" and the blog teaser were removed (see section 4). |
| `/products/` | `products/index.html` | Products: interactive selector plus all 4 products expanded (Floxny, Alaap CRM, Salon AI OS, Real Estate AI Voice Agent). |
| `/about/` | `about/index.html` | About: company story, founder section (student-training part shortened to one line), team, stats strip. |
| `/contact/` | `contact/index.html` | Contact: project form (new budget options, new service list, SMS checkboxes, auto-detected phone code), email and US phone, FAQ. |
| `/blog/` | `blog/index.html` | Blog index. PLACEHOLDER: no real articles yet; cards say "Coming soon". |
| `/services/ai-automation/` | `services/ai-automation/index.html` | Service 1: AI Automation (n8n workflows, chatbots, CRM automation). |
| `/services/ai-avatar-video/` | `services/ai-avatar-video/index.html` | Service 2: AI Avatar Video Production. |
| `/services/ai-commercial-ads/` | `services/ai-commercial-ads/index.html` | Service 3: AI-Generated Commercial Ads. |
| `/services/ai-search-visibility/` | `services/ai-search-visibility/index.html` | Service 4: AI-Era Search Visibility (SEO, GEO, AEO). |
| `/services/ai-automation/ai-voice-agent/` | `services/ai-automation/ai-voice-agent/index.html` | Sub-service of AI Automation: AI Voice Agent. |
| `/services/ai-automation/ai-chatbot/` | `services/ai-automation/ai-chatbot/index.html` | Sub-service of AI Automation: AI Chatbot. |
| `/services/ai-automation/workflow-crm-automation/` | `services/ai-automation/workflow-crm-automation/index.html` | Sub-service of AI Automation: Workflow & CRM Automation. |
| `/services/ai-automation/crm-lead-automation/` | `services/ai-automation/crm-lead-automation/index.html` | Sub-service of AI Automation: CRM & Lead Automation. |
| `/services/ai-automation/business-process-automation/` | `services/ai-automation/business-process-automation/index.html` | Sub-service of AI Automation: Business Process Automation. |
| `/services/ai-automation/custom-ai-integrations/` | `services/ai-automation/custom-ai-integrations/index.html` | Sub-service of AI Automation: Custom AI Integrations. |
| `/services/` | `services/index.html` | Services index: all 5 services expanded (05 is now the Remodeler Booked Jobs Program) and the six AI Automation sub-services. |
| `/blog/template-post/` | `blog/template-post/index.html` | Blog post template. PLACEHOLDER: not an article (noindex). |
| `/404.html` | `404.html` | Not-found page (Vercel serves it automatically for unknown URLs). |
| `/remodelers/` | `remodelers/index.html` | Service 5: Remodeler Booked Jobs Program. US landing page for kitchen and bath remodelers: 9 blocks, lead form with SMS opt-in. Replaces the old 360° Consultation page. |
| `/privacy-policy/` | `privacy-policy/index.html` | Privacy Policy: 7 required sections, SMS paragraph word for word. LAYOUT DRAFT: final legal text to be supplied. |
| `/sms-terms/` | `sms-terms/index.html` | SMS Terms: program name, description, frequency, opt-out, carriers, link to Privacy Policy. |

Support files: `robots.txt`, `sitemap.xml` (every page above except `/404.html`), `vercel.json` (the 301 redirect), `assets/css/styles.css`, `assets/js/app.js`.

### Full URL list (verify nothing 404s after deployment)

```
https://toribo.agency/   ->   index.html
https://toribo.agency/products/   ->   products/index.html
https://toribo.agency/about/   ->   about/index.html
https://toribo.agency/contact/   ->   contact/index.html
https://toribo.agency/blog/   ->   blog/index.html
https://toribo.agency/services/ai-automation/   ->   services/ai-automation/index.html
https://toribo.agency/services/ai-avatar-video/   ->   services/ai-avatar-video/index.html
https://toribo.agency/services/ai-commercial-ads/   ->   services/ai-commercial-ads/index.html
https://toribo.agency/services/ai-search-visibility/   ->   services/ai-search-visibility/index.html
https://toribo.agency/services/ai-automation/ai-voice-agent/   ->   services/ai-automation/ai-voice-agent/index.html
https://toribo.agency/services/ai-automation/ai-chatbot/   ->   services/ai-automation/ai-chatbot/index.html
https://toribo.agency/services/ai-automation/workflow-crm-automation/   ->   services/ai-automation/workflow-crm-automation/index.html
https://toribo.agency/services/ai-automation/crm-lead-automation/   ->   services/ai-automation/crm-lead-automation/index.html
https://toribo.agency/services/ai-automation/business-process-automation/   ->   services/ai-automation/business-process-automation/index.html
https://toribo.agency/services/ai-automation/custom-ai-integrations/   ->   services/ai-automation/custom-ai-integrations/index.html
https://toribo.agency/services/   ->   services/index.html
https://toribo.agency/blog/template-post/   ->   blog/template-post/index.html
https://toribo.agency/404.html   ->   404.html
https://toribo.agency/remodelers/   ->   remodelers/index.html
https://toribo.agency/privacy-policy/   ->   privacy-policy/index.html
https://toribo.agency/sms-terms/   ->   sms-terms/index.html
```

### URL and navigation notes

- **301 redirect:** `vercel.json` sends `/services/business-consultation/` (and the no-slash form) to `/remodelers/` with a permanent redirect. This is the only config file in the site.
- Menu: "For Remodelers" replaces "360° Consultation" and is styled as a highlighted button (desktop menu and mobile menu). Services dropdown still lists the four AI services. `/services/` and the footer list the Remodeler Booked Jobs Program as service 05.
- Each service page lives at `/services/<service-slug>/`. The six sub-services sit under AI Automation: `/services/ai-automation/<sub-slug>/`, reachable by clicking from `/services/`, with breadcrumbs.
- `/blog/template-post/` is the only blog post. It is in `sitemap.xml` but carries `noindex,follow`. Remove the `noindex` tag when you publish a real post.

## 2. External dependencies (loaded or linked at runtime)

- **Google Fonts** (CSS link in the `<head>` of every page): `https://fonts.googleapis.com/css2` and the font files from `https://fonts.gstatic.com`. The build machine had no network access, so the three families could not be downloaded and self-hosted. To self-host later, download the .woff2 files into `assets/fonts/`, add `@font-face` rules and replace the Google Fonts `<link>`.
- No JS libraries, no CDN scripts, no analytics, no third-party form service. `assets/vendor/` is empty.
- Outbound links only (new tab, `rel="noopener"`): floxny.com, alaap-crm.vercel.app, toriboit.com, wa.me (WhatsApp), YouTube (company intro video and channel), and the team’s Facebook, Instagram and LinkedIn pages.
- Note on the "no `http://`" check: the only hits are XML namespace identifiers, not links, and files break without them: `xmlns="http://www.w3.org/2000/svg"` in the 33 files in `assets/icons/*.svg` and in `assets/favicon.svg`, and the sitemap namespace in `sitemap.xml`. This MANIFEST also contains the string once, in this sentence. Everything else is https.

## 3. Placeholders to fill before launch

FORMAT: FILE → WHAT IT IS → REQUIRED SIZE / FORMAT

Every placeholder the brief marks in yellow brackets is shown on the page as a **yellow bracketed highlight** (CSS class `ph`). To find them all: search the files for `class="ph`.

- assets/js/app.js (`BOOKING_URL`, near the top of the "REMODELER PAGE" block) → booking link (Calendly / GoHighLevel). Every "Book a 15-minute call" button on the site uses it. While it is empty, the buttons scroll to the form on `/remodelers/`. → one https:// URL
- assets/js/app.js (`CONTACT.email`, `CONTACT.phone`, line 5) → business email and US phone. Filling them turns every yellow `[hello@toribo.agency]` / `[+1 …]` placeholder (footer on every page, Contact page, Privacy Policy) into a real mailto: / tel: link. → email; phone with country code, e.g. +15125550123
- remodelers/index.html (hero headline) → first city, shown as `[City]` → text, replace the whole `<span class="ph">[City]</span>`
- remodelers/index.html (Block 6, guarantee) → Option B is shown now ("Try the first month. If you’re not happy, cancel, no questions asked."). Option A is kept in an HTML comment above the block, with `[X]` still to choose. → one sentence
- privacy-policy/index.html → legal company name, company address, effective date. The email is the shared email placeholder above. → text
- sms-terms/index.html → help email in section 4 → email
- contact/index.html, index.html and remodelers/index.html (`<form data-endpoint="REPLACE_WITH_WEBHOOK">`) → form webhook URL. Until you replace it the forms show their error message. The remodeler form and the project forms can use different webhooks. → your n8n / GHL webhook URL. Receives JSON (fields in section 6)
- assets/img/remodel-kitchen.webp → stand-in illustration for a finished-kitchen photo (hero and Block 7). The brief asks for real photos; none could be downloaded here. → replace with a real photo, same file name, 1200x900 or larger, 4:3, .webp, max 1600 px wide, under 250 KB
- assets/img/remodel-bath.webp → stand-in illustration for a finished-bathroom photo (Block 7) → as above
- assets/remodelers-og.jpg → social share image for `/remodelers/` (simple generated card that uses the kitchen illustration) → 1200x630 jpg, under 250 KB
- assets/og-image.jpg → social share image for every other page (simple generated version) → 1200x630 jpg, under 250 KB
- assets/favicon.svg → vector favicon (hand-drawn approximation of the logo mark) → SVG, square viewBox
- assets/favicon.ico, assets/apple-touch-icon.png → icons made from the existing logo files → ico 16/32/48; png 180x180
- blog/index.html (cards rendered by assets/js/app.js `POSTS`) → six "Coming soon" cards. They are placeholders, not articles. → replace with real post cards
- blog/template-post/index.html → blog post template, all text in [square brackets] → copy the file per post; cover image 1600x900 webp
- assets/img/ahmed.webp, assets/img/saniyat.webp → team portraits (real photos) → 1000x1000 webp, under 250 KB
- assets/img/intro-thumb.webp → thumbnail for the company intro YouTube video → 1600x690 webp
- assets/js/app.js (`CONTACT.whatsapp`) → WhatsApp number 8801790341967, used on the WhatsApp buttons → digits with country code

**Not on the site:** the opt-in confirmation text message goes in your CRM / automation, not in this folder. Use exactly:

> Toribo Agency: Thanks for reaching out! We’ll text you to confirm your call. Msg frequency varies. Msg & data rates may apply. Reply HELP for help, STOP to opt out.

## 4. Filler copy, removed sections and edits made by the builder (please review)

**Remodeler page (`/remodelers/`).** All block text comes from the brief word for word. The builder added only: the section headings "Sound familiar?" (from the brief), "How it works", "What’s included", "Why remodelers choose us" and "Questions remodelers ask"; the line under the FAQ heading ("Still unsure? Book a 15-minute call and we’ll answer it."); the form heading "Book my call" and its one-line intro; the page SEO title and description are the brief’s. The FAQ is also published as FAQPage structured data. No reviews, case studies or numbers were invented; Block 7 has no case-study slot yet (add one later, as the brief says).

**Illustrations instead of photos.** The two images on `/remodelers/` are drawn stand-ins, not photos (see section 3).

**Legal pages.** The layout, the section list and the SMS paragraph follow the brief. The short sentences in each section are the builder’s draft so the page is not empty. The brief says final legal text will be supplied separately; have it reviewed before launch.

**Removed from the HTML (brief section 6):** the Home "What clients say about working with us!" section (it held four reason cards, no reviews) and the Home blog teaser with its four "Coming soon" cards. They are removed, not hidden with CSS. The `/blog/` page itself still shows its placeholder cards, because the brief only asked to hide them on the Home page.

**Changed copy elsewhere:** every "360° Business Consultation" mention became "Remodeler Booked Jobs Program" or "For Remodelers": menu, footer, `/services/`, Home service explorer tab (3 new items written by the builder from the brief), the Home promo section (now about the remodeler program), the "other services" tiles at the bottom of each service page, the About page, the Contact page copy and FAQ, and the contact form service list. Contact page pricing text now reads "Most projects are custom-quoted. Our Remodeler program has one fixed monthly price." with a link to `/remodelers/`. The About page keeps one line about Toribo IT with a link to toriboit.com; the paragraph about teaching students was removed. The Home "About us" paragraph still mentions Toribo IT as an education platform; the brief only named the About page, so it was left alone.

**Footer:** "Toribo Agency © 2026", email and US phone placeholders, Privacy Policy and SMS Terms links, location "Dhaka, Bangladesh" kept. Confirm Dhaka vs Feni.

**Still in the earlier copy, from your own profile or the earlier drafts (please confirm or remove):** About page "3+ years building AI automation" and "4 countries" (USA, Dubai, Turkey, Germany); Contact page "Active in 4 countries"; the Home "Trusted partners" strip; the claims flagged earlier in the AI service pages (ad platform sizes, "30 to 90 seconds" explainers, "work with businesses outside Bangladesh", Floxny "18 n8n modules"). Salon AI and the Real Estate Voice Agent show "Coming soon" with no link, but a few FAQ lines on the Business Process Automation page still mention them as examples.

## 5. Fonts

Loaded from Google Fonts (see section 2):

- **Manrope**: 400, 500, 600, 700, 800
- **Hind Siliguri**: 400, 500, 600 (Bengali glyphs)
- **Playfair Display**: italic 500

## 6. Technical notes

- **Lead form (`/remodelers/`):** fields Your name, Business name, Mobile phone (country default +1), Email, City you serve, jobs per month (1–2 / 3–5 / 6+, optional). Two consent checkboxes, never pre-checked, with the exact text from the brief. The form submits when both are unticked. JSON POST to `data-endpoint`: `form`, `name`, `business`, `phone`, `email`, `city`, `capacity`, `sms_transactional_consent`, `sms_transactional_consent_text`, `sms_marketing_consent`, `sms_marketing_consent_text`, `page`, `submitted_at`. The consent text is sent only for a box that was ticked, so you keep a record of what the person agreed to.
- **Project form (Contact page and Home):** budget chips are $1,000–$1,999 / $2,000–$4,999 / $5,000+ / Not sure yet. Service list starts with "Remodeler Booked Jobs Program ($1,997/mo)". Same two unchecked SMS checkboxes; the JSON now also carries `sms_transactional_consent` and `sms_marketing_consent`. Phone code is detected from the visitor’s time zone and browser language (Bangladesh time zone gives +880); anything undetectable falls back to +1.
- **Mobile:** sticky "Book a 15-minute call" bar on `/remodelers/` below 760 px; it hides while the form is on screen. Tested at 360 px: no horizontal scroll on any page.
- Images: all `.webp`, `.svg`, plus `og-image.jpg`, `remodelers-og.jpg` and `apple-touch-icon.png`. Every file is under 250 KB and no edge is over 1600 px. Two scene atlases (`scene-search.webp`, `scene-consult.webp`) were reduced to 1600 px wide; the script scales them back up in memory to match the layer coordinates it uses.
- All internal links and asset paths are root-relative. No `<base>`, no hash routing.
- Animations are disabled under `prefers-reduced-motion: reduce`, including the workflow animation. If `app.js` fails to load, the animation box stays empty and the page is otherwise unaffected.
- Vercel needs no other config. Folders with `index.html` serve at their trailing-slash URLs and `404.html` is used for unknown paths.

## 7. Brief launch checklist, status

- [x] `/remodelers/` built, all 9 blocks, mobile-first
- [x] 301 redirect from `/services/business-consultation/` (`vercel.json`; takes effect on Vercel)
- [ ] Booking link works: add `BOOKING_URL`
- [x] Lead form submits with boxes unticked; checkboxes unchecked by default (tested). Needs the real webhook.
- [x] `/privacy-policy/` and `/sms-terms/` built and linked from the footer and both form types. Final text to come.
- [x] Contact page: new budget options, new service list, auto-detected phone code with +1 fallback
- [~] Footer shows Toribo Agency ©; email and US phone are placeholders until you fill them
- [x] Empty testimonials and Home "Coming soon" blog hidden (removed)
- [ ] All yellow [bracketed] placeholders filled in (section 3)
- [~] Tested at 360 px and 1440 px in Chrome. Not tested on real iPhone and Android devices.

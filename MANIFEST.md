# MANIFEST — toribo-agency-site

Static site for https://toribo.agency. Plain HTML, CSS and JavaScript. No build step, no framework, no server code. Deploy the folder as-is to Vercel.

## 1. Pages and purpose

| URL | File | Purpose |
|---|---|---|
| `/` | `index.html` | Home: hero, service explorer, cases, blog teaser, company video, project brief form. |
| `/products/` | `products/index.html` | Products: interactive selector plus all 4 products expanded (Floxny, Alaap CRM, Salon AI OS, Real Estate AI Voice Agent). |
| `/about/` | `about/index.html` | About: company story, founder section, team, stats strip. |
| `/contact/` | `contact/index.html` | Contact: project brief form, direct contact options, FAQ. |
| `/blog/` | `blog/index.html` | Blog index. PLACEHOLDER: no real articles yet; cards say "Coming soon". |
| `/services/ai-automation/` | `services/ai-automation/index.html` | Service 1: AI Automation (n8n workflows, chatbots, CRM automation). |
| `/services/ai-avatar-video/` | `services/ai-avatar-video/index.html` | Service 2: AI Avatar Video Production. |
| `/services/ai-commercial-ads/` | `services/ai-commercial-ads/index.html` | Service 3: AI-Generated Commercial Ads. |
| `/services/ai-search-visibility/` | `services/ai-search-visibility/index.html` | Service 4: AI-Era Search Visibility (SEO, GEO, AEO). |
| `/services/business-consultation/` | `services/business-consultation/index.html` | Service 5: 360° Business Consultation. |
| `/services/ai-automation/ai-voice-agent/` | `services/ai-automation/ai-voice-agent/index.html` | Sub-service of AI Automation: AI Voice Agent. |
| `/services/ai-automation/ai-chatbot/` | `services/ai-automation/ai-chatbot/index.html` | Sub-service of AI Automation: AI Chatbot. |
| `/services/ai-automation/workflow-crm-automation/` | `services/ai-automation/workflow-crm-automation/index.html` | Sub-service of AI Automation: Workflow & CRM Automation. |
| `/services/ai-automation/crm-lead-automation/` | `services/ai-automation/crm-lead-automation/index.html` | Sub-service of AI Automation: CRM & Lead Automation. |
| `/services/ai-automation/business-process-automation/` | `services/ai-automation/business-process-automation/index.html` | Sub-service of AI Automation: Business Process Automation. |
| `/services/ai-automation/custom-ai-integrations/` | `services/ai-automation/custom-ai-integrations/index.html` | Sub-service of AI Automation: Custom AI Integrations. |
| `/services/` | `services/index.html` | Services index: all 5 services expanded, with the six AI Automation sub-services listed. |
| `/blog/template-post/` | `blog/template-post/index.html` | Blog post template. PLACEHOLDER: not an article (noindex). |
| `/404.html` | `404.html` | Not-found page (Vercel serves it automatically for unknown URLs). |

Support files: `robots.txt`, `sitemap.xml` (lists every page above except `/404.html`), `assets/css/styles.css`, `assets/js/app.js`.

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
https://toribo.agency/services/business-consultation/   ->   services/business-consultation/index.html
https://toribo.agency/services/ai-automation/ai-voice-agent/   ->   services/ai-automation/ai-voice-agent/index.html
https://toribo.agency/services/ai-automation/ai-chatbot/   ->   services/ai-automation/ai-chatbot/index.html
https://toribo.agency/services/ai-automation/workflow-crm-automation/   ->   services/ai-automation/workflow-crm-automation/index.html
https://toribo.agency/services/ai-automation/crm-lead-automation/   ->   services/ai-automation/crm-lead-automation/index.html
https://toribo.agency/services/ai-automation/business-process-automation/   ->   services/ai-automation/business-process-automation/index.html
https://toribo.agency/services/ai-automation/custom-ai-integrations/   ->   services/ai-automation/custom-ai-integrations/index.html
https://toribo.agency/services/   ->   services/index.html
https://toribo.agency/blog/template-post/   ->   blog/template-post/index.html
https://toribo.agency/404.html   ->   404.html
```

### URL structure notes

- Each service page lives at `/services/<service-slug>/`. The six sub-services all sit under AI Automation: `/services/ai-automation/<sub-slug>/`.
- All six sub-services fit under one of the 5 services in the spec (AI Automation). No sixth service was invented.
- Every sub-service page is reachable by clicking: `/services/` → AI Automation → sub-service. `/services/` also links to AI Automation, and the AI Automation page lists all six. Each has a breadcrumb.
- `/blog/template-post/` is the only blog post. It is listed in `sitemap.xml` as required, but carries `noindex,follow` so a placeholder is not indexed. Remove the `noindex` tag when you publish a real post.

## 2. External dependencies (loaded or linked at runtime)

- **Google Fonts** (CSS link in the `<head>` of every page): `https://fonts.googleapis.com/css2` and the font files from `https://fonts.gstatic.com`. Reason: the build machine had no network access, so the three families could not be downloaded and self-hosted. To self-host later, download the .woff2 files into `assets/fonts/`, add an `assets/fonts/fonts.css` with `@font-face` rules and replace the Google Fonts `<link>` with it.
- No JS libraries, no CDN scripts, no analytics, no third-party form service.
- Outbound links only (open in a new tab, `rel="noopener"`): floxny.com, alaap-crm.vercel.app, toriboit.com, wa.me (WhatsApp), YouTube (company intro video and channel), and the team’s Facebook, Instagram and LinkedIn pages.
- Note on the "no `http://`" check: the only remaining hits are XML namespace identifiers, not links. They are required for the files to work: `xmlns="http://www.w3.org/2000/svg"` in the 33 standalone files in `assets/icons/*.svg`, and the sitemap namespace in `sitemap.xml`. Everything else is https.

## 3. Placeholders to replace before launch

FORMAT: FILE → WHAT IT IS → REQUIRED SIZE / FORMAT

- contact/index.html and index.html (`<form data-endpoint="REPLACE_WITH_WEBHOOK">`) → form webhook URL. Until you replace it the form shows its error message. → your n8n webhook URL (receives JSON: name, phone, email, service, serviceNote, budget, message, page)
- assets/js/app.js (`CONTACT.email`, `CONTACT.phone`) → public email and phone shown in the contact area. Empty now; only WhatsApp shows. → text
- assets/og-image.jpg → social share image (simple generated version) → 1200x630 jpg, under 250 KB
- assets/favicon.svg → vector favicon (hand-drawn approximation of the logo mark) → SVG, square viewBox
- assets/favicon.ico → favicon (made from the existing 64px icon) → 16/32/48 px ico
- assets/apple-touch-icon.png → home-screen icon (existing logo mark) → 180x180 png
- blog/index.html (cards rendered by assets/js/app.js `POSTS`) → six "Coming soon" category cards. They are placeholders, not articles. → replace with real post cards
- blog/template-post/index.html → blog post template, all text in [square brackets] → copy the file per post; cover image 1600x900 webp
- assets/img/ahmed.webp → Ahmed Shahria portrait (real photo) → 1000x1000 webp, under 250 KB
- assets/img/saniyat.webp → Saniat Hossain founder portrait (real photo) → 1000x1000 webp, under 250 KB
- assets/img/intro-thumb.webp → thumbnail for the company intro YouTube video (links to https://youtu.be/hLe0nQ8hoWI) → 1600x690 webp
- assets/js/app.js (`CONTACT.whatsapp`) → WhatsApp number 8801790341967, used on every WhatsApp button → digits with country code

Social proof: the site has no testimonials, client names, logos, review scores or invented stats. The Home heading "What clients say about working with us!" introduces four reasons to work with the team, not quotes. If you add client quotes, add them as a labelled slot in that section.

## 4. Filler copy and edits made by the builder (please rewrite or confirm)

- All text on the 5 service pages and 6 sub-service pages, the `/services/` intro, and the six Home service-explorer items was written from your notes. Check these claims: ad platform sizes (Meta, Google, TikTok), explainer length "30 to 90 seconds", "work with businesses outside Bangladesh", chatbot "at any hour", the Voice Agent calendar-booking FAQ, and the "Floxny (18 n8n modules)" and "Salon AI Operating System" mentions on the Business Process Automation page.
- Numbers that came from your profile, not from the spec: About page "3+ years building AI automation" and "4 countries" (USA, Dubai, Turkey, Germany); Contact page "Active in 4 countries". Remove them if you cannot back them up.
- Spec conformity edits: Salon AI Operating System and Real Estate AI Voice Agent show a "Coming soon" state with no outbound link (Products page, Home cases and product selector). About stat changed from "4 products built and live" to "from dental to real estate, two live and two coming soon". Products eyebrow changed from "Built and live" to "Live and coming soon". The old "60 nodes live" figure for the Real Estate agent is not shown anywhere.
- Page `<title>` and `<meta name="description">` text for every page was written by the builder.
- New pages with builder-written text: `/services/`, `/blog/template-post/`, `/404.html`, and the "All four products" section on `/products/`.
- Footer says "Based in Dhaka, Bangladesh"; the founder works from Feni. Confirm which you want.
- The Home page second heading ("Then, we build AI systems to solve them.") is now an `h2` so each page has one `h1`.

## 5. Fonts

Loaded from Google Fonts (see section 2):

- **Manrope**: 400, 500, 600, 700, 800
- **Hind Siliguri**: 400, 500, 600 (Bengali glyphs)
- **Playfair Display**: italic 500

## 6. Technical notes

- Images: all `.webp`, `.svg`, plus `og-image.jpg` and `apple-touch-icon.png` as the spec lists. Every file is under 250 KB and no edge is over 1600 px. Two scene atlases (`scene-search.webp`, `scene-consult.webp`) were reduced to 1600 px wide; the script scales them back up in memory to match the layer coordinates it uses.
- All internal links and asset paths are root-relative. No `<base>`, no hash routing.
- Animations are disabled under `prefers-reduced-motion: reduce`, including the workflow animation, which then shows a still frame. If `app.js` fails to load, the animation box stays empty and the page is otherwise unaffected.
- The form posts JSON to `data-endpoint`; it uses no third-party form service.
- Vercel needs no config. Folders with `index.html` serve at their trailing-slash URLs and `404.html` is used for unknown paths.

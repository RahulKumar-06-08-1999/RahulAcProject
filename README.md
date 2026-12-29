# Patna AC Service Frontend

**[Rahul Kumar](https://github.com/RahulKumar-06-08-1999)** · Next.js and Tailwind CSS frontend portfolio project

A local service business needs visitors to find a service, check the areas it covers and get in touch from a phone. This frontend demonstrates that journey with service detail pages, a mobile contact flow and a static export. This repository is a source-code showcase. The separate live frontend for tax and registration services is [Easy Registration](https://easy-registration.com/).

[Explore the service detail template](app/services/%5Bslug%5D/page.js) · [Read the business configuration](lib/siteConfig.js) · [Inspect the static export settings](next.config.mjs)

<details>
<summary><strong>Original project guide, setup and deployment</strong></summary>

A complete, production-ready static website for an AC Repair & Service business in Patna, Bihar.

**Built with:** Next.js 14 (App Router) · Tailwind CSS · Static Export · SEO Optimized

---

## ✨ Features

- 11 pages: Home, About, Services (+ 6 detail pages), Contact, Areas We Serve, Testimonials, FAQ, Privacy, Terms, 404
- Sticky mobile Call & WhatsApp buttons + Floating WhatsApp button
- 20+ FAQs across 6 categories with JSON-LD FAQPage schema
- 10 realistic customer testimonials
- LocalBusiness, Organization, Service, BreadcrumbList, FAQPage JSON-LD schema
- Dynamic `sitemap.xml` and `robots.txt` generated at build time
- Per-page dynamic metadata (title, description, OG, Twitter, canonical)
- Mobile-first responsive design, smooth scroll, hover effects, micro animations
- Edit **all** business info from a single file: `lib/siteConfig.js`
- Static export → deploy anywhere (Vercel, Netlify, GitHub Pages, S3, etc.)

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev
# → http://localhost:3000

# 3. Build for production (outputs to /out)
npm run build
```

> Static export is enabled in `next.config.mjs` (`output: 'export'`). The `out/` folder is a fully static site.

---

## ✏️ Editing Content (Most Important)

**Everything you need to change lives in `lib/siteConfig.js`** — phone, WhatsApp, email, address, hours, founder info, social links, SEO defaults, navigation. Just open the file, change the values, save, and redeploy.

| To change… | Edit this file |
|---|---|
| Phone / WhatsApp / Email / Address | `lib/siteConfig.js` → `siteConfig` object |
| Business hours | `lib/siteConfig.js` → `siteConfig.hours` |
| Founder / owner info | `lib/siteConfig.js` → `siteConfig.founder` |
| SEO keywords, default title/description | `lib/siteConfig.js` → `seoDefaults` |
| Navigation links | `lib/siteConfig.js` → `navLinks` |
| Services list (homepage + detail pages) | `lib/services.js` |
| Testimonials | `lib/testimonials.js` |
| FAQs | `lib/faqs.js` |
| Service areas | `lib/areas.js` |
| Sitemap entry (when you add a page) | `app/sitemap.js` |
| Header / Footer / Theme colors | `components/Navbar.js` · `components/Footer.js` · `tailwind.config.js` |
| Contact form backend | `components/ContactForm.js` (currently frontend-only; see below) |

### Wiring the contact form to a real backend (optional)

The form in `components/ContactForm.js` is currently **frontend-only** and shows a success message after a delay. To make it actually send email, choose ONE of these and follow their instructions:

- **Formspree** — easiest, no backend code. Sign up, get an endpoint, replace the `setTimeout` in `onSubmit` with a `fetch` to `https://formspree.io/f/YOUR_ID`.
- **EmailJS** — sends from the browser using your Gmail/Outlook.
- **Web3Forms** / **Getform** / **Basin** — alternatives to Formspree.
- **Your own API route** — remove `output: 'export'` from `next.config.mjs`, add an `app/api/contact/route.js` that uses Nodemailer or Resend, then `fetch('/api/contact', ...)` from the form.

---

## 🌐 Deploy to Vercel

1. Push the project to a GitHub/GitLab/Bitbucket repo.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Next.js. **No special config needed.**
4. (Optional) Set environment variables (Project → Settings → Environment Variables):
   - `NEXT_PUBLIC_SITE_URL` — your production domain (e.g. `https://www.yourdomain.com`)
5. Click **Deploy**. Done.

> The included `vercel.json` adds security headers and long cache for `/_next/static/*`.

### Custom domain on Vercel

Vercel → Project → Settings → Domains → Add `yourdomain.com` and `www.yourdomain.com`. Update DNS at your registrar as Vercel instructs. Then update `NEXT_PUBLIC_SITE_URL` in `lib/siteConfig.js` and redeploy.

---

## 🌐 Deploy to Netlify

1. Push the project to a GitHub/GitLab/Bitbucket repo.
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import existing project**.
3. Build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `out`
   - **Node version:** `20` (set in `.nvmrc` or Netlify env var `NODE_VERSION=20`)
4. (Optional) Environment variables:
   - `NEXT_PUBLIC_SITE_URL` — your production domain
5. Click **Deploy**.

### Netlify `_redirects` for SPA fallback (optional)

Because this is a static export with `trailingSlash: true`, all routes work as real files. You don't strictly need a redirects file. But to be safe, create `public/_redirects`:

```
/*  /index.html  200
```

### Custom domain on Netlify

Netlify → Site → Domain settings → Add custom domain. Update DNS at your registrar. Then update `NEXT_PUBLIC_SITE_URL` in `lib/siteConfig.js` and redeploy.

---

## 🗺️ Google Maps Embed

The Contact page has a placeholder for a Google Maps embed. To replace it:

1. Go to [Google Maps](https://maps.google.com) → search for your business.
2. Click **Share** → **Embed a map** → copy the `<iframe>` HTML.
3. Open `app/contact/page.js` and replace the placeholder block (look for `// Google Maps placeholder`) with the iframe.

---

## 🎨 Design Tokens

- **Primary colors:** blue gradient (Tailwind `primary-50` → `primary-950`)
- **Accent:** amber (`#f59e0b`) for stars / highlights
- **Success / WhatsApp:** green (`#25D366`)
- All defined in `tailwind.config.js` — change once, apply everywhere.

---

## 📁 Project Structure

```
.
├── app/                          # Next.js App Router
│   ├── layout.js                 # Root layout (Navbar + Footer + JSON-LD)
│   ├── page.js                   # Home
│   ├── not-found.js              # 404
│   ├── sitemap.js                # Auto-generated sitemap.xml
│   ├── robots.js                 # Auto-generated robots.txt
│   ├── globals.css               # Tailwind + custom components
│   ├── about/page.js
│   ├── services/
│   │   ├── page.js               # Services overview
│   │   └── [slug]/page.js        # 6 service detail pages
│   ├── contact/page.js
│   ├── areas-we-serve/page.js
│   ├── testimonials/page.js
│   ├── faq/page.js
│   ├── privacy-policy/page.js
│   └── terms-conditions/page.js
├── components/                   # Reusable UI
│   ├── Navbar.js
│   ├── Footer.js
│   ├── Hero.js
│   ├── ServicesOverview.js
│   ├── ServiceCard.js
│   ├── TrustIndicators.js
│   ├── WhyChooseUs.js
│   ├── HowItWorks.js
│   ├── Testimonials.js
│   ├── FAQSection.js
│   ├── ContactForm.js
│   ├── CTASection.js
│   ├── FinalCTA.js
│   ├── PageHeader.js
│   ├── StickyMobileButtons.js
│   ├── FloatingWhatsApp.js
│   ├── JsonLd.js
│   └── Icons.js
├── lib/                          # Data + helpers
│   ├── siteConfig.js             # ⭐ EDIT BUSINESS INFO HERE
│   ├── services.js
│   ├── testimonials.js
│   ├── faqs.js
│   ├── areas.js
│   ├── metadata.js
│   └── schema.js
├── next.config.mjs
├── tailwind.config.js
├── postcss.config.mjs
├── jsconfig.json                 # @/ path alias
├── package.json
├── vercel.json
└── README.md
```

---

## 🔍 SEO Checklist (Already Implemented)

- ✅ Per-page dynamic `<title>`, `<meta description>`, canonical URL
- ✅ Open Graph + Twitter Card tags
- ✅ LocalBusiness JSON-LD (with hours, geo, address, ratings)
- ✅ Organization JSON-LD
- ✅ Service JSON-LD on each service detail page
- ✅ FAQPage JSON-LD on FAQ & service pages
- ✅ Review JSON-LD on testimonials page
- ✅ BreadcrumbList JSON-LD on inner pages
- ✅ Dynamic `sitemap.xml` (15+ URLs)
- ✅ `robots.txt`
- ✅ Mobile-first responsive
- ✅ `theme-color` meta + viewport
- ✅ Security headers (`vercel.json`)
- ✅ Pre-rendered static export (instant load, great LCP)

---

## 🛠️ Tech Stack

- **Next.js 14.2** with App Router
- **React 18**
- **Tailwind CSS 3.4**
- **Inter** font (next/font/google — no FOUT)
- **Zero external UI libs** — fast, no bloat

---

## 📜 License

Private project. All rights reserved.

</details>

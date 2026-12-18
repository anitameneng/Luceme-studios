# LUCEME STUDIOS

> *"Illuminate Your Moments. Transform Your Spaces."*

An interactive two-page event lighting decoration platform and MBA Business Analytics capstone prototype built with React, TypeScript, Tailwind CSS, and Vite.

## Project Purpose

LUCEME STUDIOS enables prospective event hosts, wedding planners, and corporate organizers to explore lighting concepts, configure venue requirements, inspect a rule-based preliminary quotation in real time, and submit a structured project inquiry that preserves full estimator specifications.

## Website Scope (Two-Page Architecture)

- **Home (`src/pages/Home.tsx`)**: Hero section, filterable 6-item Portfolio Gallery with *"Use This Inspiration"* pre-fill, 6 Lighting Services cards, 4-step How It Works overview, and the 7-step Interactive Quotation Estimator.
- **Contact (`src/pages/Contact.tsx`)**: Studio contact information, attached estimator configuration brief, validated Customer Inquiry Form, optional venue photo preview, and Prototype Demo Mode confirmation.

## Project Structure

```text
├── .github/workflows/deploy.yml   # Automated GitHub Pages build & deploy workflow
├── public/favicon.svg             # Brand favicon
├── src/
│   ├── assets/images/             # Generated editorial lighting photographs
│   ├── components/
│   │   ├── Header.tsx             # Responsive navigation bar (Home, Portfolio, Services, Contact, Request an Estimate)
│   │   ├── Footer.tsx             # Consistent footer + Capstone Analytics Schema modal
│   │   ├── Hero.tsx               # Full-width hero with primary & secondary scroll CTAs
│   │   ├── Gallery.tsx            # Filterable portfolio gallery + lightbox + inspiration pre-fill
│   │   ├── Services.tsx           # 6 core services + 4-step How It Works section
│   │   ├── Estimator.tsx          # 7-step interactive event & lighting configurator
│   │   ├── EstimateSummary.tsx    # Live itemized breakdown, range, disclaimer & handoff buttons
│   │   └── ContactForm.tsx        # Validated inquiry form with estimator payload transfer
│   ├── data/
│   │   ├── pricingConfig.ts       # CENTRALIZED pricing rates, business contact details & API endpoint
│   │   └── galleryData.ts         # Portfolio items, services, and How It Works copy
│   ├── pages/
│   │   ├── Home.tsx               # Page 1
│   │   └── Contact.tsx            # Page 2
│   ├── types/luceme.ts            # TypeScript data models (Estimator, InquiryRecord, Analytics)
│   ├── utils/
│   │   ├── calculateEstimate.ts   # Pure rule-based calculation engine
│   │   ├── validation.ts          # Form & image upload validation (JPG/JPEG/PNG/WEBP, max 5 MB)
│   │   └── analytics.ts           # Capstone KPI calculations & browser-local demo storage
│   ├── App.tsx                    # State management and Home/Contact routing
│   ├── index.css                  # Tailwind CSS v4 theme & accessibility rules
│   └── main.tsx                   # Application entry point
├── index.html
├── package.json
└── vite.config.ts                 # Configured with `base: './'` for GitHub Pages subpath compatibility
```

## Configurable Business & Pricing Details

All business contact details and hypothetical pricing rates live in **`src/data/pricingConfig.ts`**:

- **Business Contact Details (`BUSINESS_CONFIG`)**:
  - `contactEmail`: `info@lucemestudios.com`
  - `telephone`: `(951) 634-0772`
  - `serviceArea`: `Southern California`
  - `socialMediaUrl`: `https://instagram.com/lucemestudios` (`Instagram.com/lucemestudios`)
  - `inquiryApiEndpoint`: `''` (leave empty for Prototype Demo Mode; set to your Formspree/backend webhook URL when ready for live delivery)
- **Illustrative Academic Sample Rates (`PRICING_RATES`, `COMPLEXITY_OPTIONS`, `LIGHTING_OPTIONS`, `DELIVERY_ZONES`, `VENUE_SIZE_PRESETS`)**:
  - Edit base packages (`Basic $350`, `Standard $650`, `Premium $1,000`), area rate (`$0.80/sq. ft.`), lighting add-ons, installation, dismantling (`$100`), delivery zones, and contingency (`10%`) without changing `calculateEstimate.ts`.

## Placeholder & Generated Visual Assets

- `src/assets/images/hero_luxury_lighting_*.jpg` — Hero backdrop
- `src/assets/images/gallery_wedding_canopy_*.jpg` — Wedding reception canopy
- `src/assets/images/gallery_chandelier_ballroom_*.jpg` — Ballroom chandelier cluster
- `src/assets/images/gallery_birthday_lounge_*.jpg` — Milestone birthday lounge
- `src/assets/images/gallery_corporate_gala_*.jpg` — Corporate keynote & stage wash
- `src/assets/images/gallery_outdoor_garden_*.jpg` — Outdoor courtyard bistro lights
- **Gallery Slot 6 (`Private Pavilion Architectural Study` in `src/data/galleryData.ts`)**: Uses an inline SVG architectural light schematic (`imageSrc: null, isPlaceholderSchematic: true`). To replace it with a real venue photograph, add the photo to `src/assets/images/` and set `imageSrc` in `galleryData.ts`.

## Live Functions vs. Backend-Required Functions

| Capability | Current Prototype Behavior | Production Upgrade Path |
| :--- | :--- | :--- |
| Interactive Estimator & Breakdown | **Live** in-browser calculation | Ready for production use once sample rates are replaced with commercial pricing |
| Inspiration & Service Pre-Fill | **Live** state transfer across sections/pages | Ready for production |
| Venue Photo Upload & Preview | **Live** validation (JPG/PNG/WEBP <= 5 MB) & preview in browser session | Connect object storage (S3/Cloud Storage) on form submission |
| Customer Inquiry Submission | **Prototype Demo Mode** saves structured `InquiryRecord` JSON to browser `localStorage` | Set `BUSINESS_CONFIG.inquiryApiEndpoint` to a verified backend or email API |
| Business Analytics KPIs | Tracks live browser-session starts, completions, completeness, and service mix | Connect CRM statuses (`New` → `Contacted` → `Quoted` → `Won`/`Lost`), `firstResponseDate`, and `finalQuote` |

## Business Analytics Data Model & KPIs

Implemented in `src/types/luceme.ts` and `src/utils/analytics.ts` (inspectable in-app via **Capstone Analytics Schema** in the footer):

1. **Estimate Completion Rate** = `(Completed estimates / Estimator starts) × 100`
2. **Inquiry Conversion Rate** = `(Submitted inquiries / Completed estimates) × 100`
3. **Inquiry Completeness** = `(Complete inquiries / Total inquiries) × 100`
4. **Average Response Time** = `AVG(firstResponseDate - submissionDate)` *(requires future CRM records)*
5. **Estimate Variance** = `((Final quote - Estimated midpoint) / Estimated midpoint) × 100` *(requires future commercial `finalQuote` records)*
6. **Popular Service Mix** = Frequency of selections across `lightingOptions`
7. **Lead-to-Booking Rate** = `(Confirmed bookings [Won] / Qualified inquiries) × 100` *(requires future CRM status updates)*

## Local Development & Build

```bash
npm install
npm run dev      # Starts dev server on http://localhost:3000
npm run lint     # TypeScript check
npm run build    # Produces static production bundle in ./dist
```

## GitHub & Free GitHub Pages Publishing Instructions

1. **Download the Project**: Export or download the project archive from your workspace.
2. **Extract the Files**: Unzip the archive into a local folder on your computer (e.g., `luceme-studios/`).
3. **Create a GitHub Repository**:
   - Sign in to [GitHub](https://github.com) and click **New repository**.
   - Name the repository (for example, `luceme-studios`), choose **Public** (required for free GitHub Pages on standard accounts), and leave it empty without initializing a README.
4. **Upload All Files**:
   - **Option A (GitHub Web UI)**: Open your new repository, click **uploading an existing file**, drag and drop all extracted files and folders (ensure hidden folders like `.github/` are included), and commit to the `main` branch.
   - **Option B (Git CLI)**:
     ```bash
     git init
     git add .
     git commit -m "Initial LUCEME STUDIOS release"
     git branch -M main
     git remote add origin https://github.com/<YOUR-USERNAME>/luceme-studios.git
     git push -u origin main
     ```
5. **Configure GitHub Pages**:
   - Go to **Settings → Pages** in your GitHub repository.
   - Under **Build and deployment → Source**, select **GitHub Actions**.
6. **Publish the Website**:
   - The included `.github/workflows/deploy.yml` workflow will automatically run `npm ci` and `npm run build`, then publish `./dist` to `https://<YOUR-USERNAME>.github.io/luceme-studios/`.
   - Because `vite.config.ts` sets `base: './'`, all scripts, styles, favicon, and images resolve cleanly under the repository subpath.
7. **Update the Website Later**:
   - Edit `src/data/pricingConfig.ts`, `src/data/galleryData.ts`, or components locally, then commit and push to `main` (or upload updated files via GitHub). GitHub Actions will rebuild and redeploy automatically within 1–2 minutes.

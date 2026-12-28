# EstatePersona — Independent Real Estate Consultant Template

**LIVE DEMO : https://estatepersona.vercel.app/ **

**EstatePersona** ("The Property Atelier") is a luxury, editorial, JSON-driven personal-brand website built with **Next.js 14 (App Router)**, **React 18**, **TypeScript**, and **100% Plain CSS** (zero Tailwind, CSS Modules, or UI frameworks).

It is designed as a reusable commercial template for independent real estate consultants, solo luxury brokers, and private property advisors.

---

## 1. Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

For production builds:

```bash
npx tsc --noEmit
npm run build
npm start
```

---

## 2. Central Google Sheets Enquiry Setup

All enquiries submitted from the **Contact page** (`/contact`) and **Property Detail pages** (`/properties/[slug]`) are routed through a single central configuration file:

- **Config file**: `config/integrations.config.json`
- **Submission helper**: `lib/enquiries.ts`

```json
{
  "googleSheets": {
    "enabled": true,
    "webhookUrl": "YOUR_DEPLOYED_APPS_SCRIPT_WEB_APP_URL",
    "sheetName": "EstatePersona_Enquiries"
  }
}
```

### How to Connect Your Live Google Sheet (2 Minutes)
1. Create a new Google Sheet and rename the first tab to `EstatePersona_Enquiries`.
2. Add headers in Row 1:
   `Submitted At | Source Page | Name | Phone | Email | Enquiry Type | Preferred Contact | Submit Action | Property Interest | Property Slug | Property Location | Property Price | Message`
3. Open **Extensions → Apps Script** and paste:

```javascript
function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(data.sheetName || 'EstatePersona_Enquiries') || ss.getSheets()[0];

  sheet.appendRow([
    data.submittedAt || new Date().toISOString(),
    data.sourcePage || '',
    data.name || '',
    data.phone || '',
    data.email || '',
    data.enquiryType || '',
    data.preferredContact || '',
    data.submitAction || '',
    data.propertyInterest || '',
    data.propertySlug || '',
    data.propertyLocation || '',
    data.propertyPrice || '',
    data.message || ''
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'success' }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

4. Click **Deploy → New deployment → Web app**:
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
5. Copy the Web App URL and paste it into `config/integrations.config.json` → `googleSheets.webhookUrl`.

---

## 3. Broker Credentials & Template Customization

To onboard a new broker/consultant, update only JSON files—no code edits required:

- **`config/site.config.json`**: Brand name, monogram, tagline, `phone`, `phoneHref`, `email`, `whatsappNumber`, `workingHours`, `homepage` copy/images, `socialLinks` (leave `"url": ""` to display non-redirecting icons until ready), and `legal` (`designerUrl: ""` disables redirect).
- **`data/consultant.json`**: Consultant name, portrait, biography, philosophy pillars, career timeline, specializations, credentials, `contact`, and `socialProfiles`.
- **`data/broker-expertise.json`**: Operating locations/corridors, property types dealt in, and builder/developer mandates.
- **`data/properties.json`**: Active portfolio listings.
- **`data/sold-properties.json`**: Sold transaction portfolio.
- **`data/testimonials.json`**: Client testimonials.
- **`data/achievements.json`**: Key statistics strip.
- **`data/locations.json`**: Service corridors shown on `/contact`.

---

## 4. Complete Folder & File Architecture

### Root Files
| File | Purpose |
| :--- | :--- |
| `package.json` | Project dependencies (`next`, `react`, `framer-motion`, `lucide-react`) and npm scripts |
| `package-lock.json` | Locked dependency tree for reproducible installs |
| `tsconfig.json` | TypeScript compiler configuration and `@/*` path alias |
| `next.config.mjs` | Next.js configuration (image optimization settings, strict mode) |
| `next-env.d.ts` | Next.js TypeScript ambient declarations |
| `README.md` | Complete project documentation, Google Sheets setup, and file reference |

---

### `config/` — Central Template & Integration Configuration
| File | Purpose |
| :--- | :--- |
| `config/site.config.json` | Master site config: brand identity, broker phone/WhatsApp/email, social links, homepage copy, feature flags, and legal credits |
| `config/integrations.config.json` | **Central Google Sheets webhook URL** (`webhookUrl`) and target sheet name for all live enquiries |
| `config/theme.config.json` | Color palette (`#EFE6DA`, `#14120E`, `#C4A47C`, etc.), typography, layout widths, and animation timing |
| `config/navigation.config.json` | Header/footer navigation links, visibility toggles, and primary/secondary CTA config |
| `config/seo.config.json` | Default SEO title template, meta description, OpenGraph image, and robots directives |

---

### `data/` — JSON Database for Broker & Portfolio Content
| File | Purpose |
| :--- | :--- |
| `data/consultant.json` | Consultant profile, biography, philosophy, timeline, credentials, contact info, and social handles |
| `data/broker-expertise.json` | Operating corridors/locations, property types dealt in, and builder/developer project mandates |
| `data/properties.json` | Active property listings with specs, pricing, gallery images, and SEO metadata |
| `data/sold-properties.json` | Completed/sold property mandates with transaction notes and dates |
| `data/testimonials.json` | Client testimonials, locations, and quotes |
| `data/achievements.json` | Headline metrics displayed in the Achievement Strip |
| `data/locations.json` | Advisory service locations displayed on the Contact page |

---

### `lib/` — Utilities, Config Loaders & Enquiry Helpers
| File | Purpose |
| :--- | :--- |
| `lib/config.ts` | Typed getters (`getSiteConfig`, `getIntegrationsConfig`, `getConsultant`, `getBrokerExpertise`, etc.) with validation |
| `lib/enquiries.ts` | **Central Google Sheets submission helper** (`submitEnquiryToGoogleSheet`) used by Contact and Property Detail forms |
| `lib/whatsapp.ts` | Dynamic WhatsApp (`wa.me`) and `mailto:` URL/message builders reading from `site.config.json` |
| `lib/validation.ts` | Form validation rules and TypeScript interfaces for enquiry forms |
| `lib/properties.ts` | Helpers to query, filter, and find related properties by slug |
| `lib/formatters.ts` | Currency, number, and text formatting helpers |
| `lib/seo.ts` | Metadata builder (`createPageMetadata`) for Next.js App Router pages |
| `lib/utils.ts` | Shared className (`cn`) helper |

---

### `types/` — TypeScript Interfaces
| File | Purpose |
| :--- | :--- |
| `types/site.ts` | Interfaces for `SiteConfig`, `IntegrationsConfig`, `ThemeConfig`, `NavigationConfig`, `SeoConfig`, `ServiceLocation` |
| `types/consultant.ts` | Interfaces for `ConsultantProfile` and `BrokerExpertise` |
| `types/property.ts` | Interfaces for `Property`, `SoldProperty`, and `PropertyFilterState` |
| `types/testimonial.ts` | Interfaces for `Testimonial` and `Achievement` |

---

### `app/` — Next.js App Router Pages & Global Styles
| File | Purpose |
| :--- | :--- |
| `app/layout.tsx` | Root layout loading Google Fonts, theme CSS variables, Header, Footer, and floating WhatsApp button |
| `app/globals.css` | Global CSS reset, design tokens, typography defaults, and hidden WebKit/Firefox scrollbars |
| `app/page.tsx` & `app/page.css` | Home page (`/`) assembling Hero, FeaturedProperties, AchievementStrip, SoldPortfolio, Testimonials, BrokerCoverage, and ContactCTA |
| `app/about/page.tsx` & `app/about/page.css` | About page (`/about`) showcasing consultant profile, story, specializations, and broker coverage |
| `app/properties/page.tsx` & `app/properties/page.css` | Active Properties page (`/properties`) with filterable grid |
| `app/properties/[slug]/page.tsx` & `page.css` | Property Detail page (`/properties/[slug]`) with gallery, specs, **inline PropertyEnquiry form** (no redirect), and related listings |
| `app/sold-properties/page.tsx` & `page.css` | Sold Portfolio page (`/sold-properties`) with mobile expandable filter toggle and transaction showcase |
| `app/testimonials/page.tsx` & `page.css` | Client Testimonials page (`/testimonials`) |
| `app/contact/page.tsx` & `app/contact/page.css` | Contact & Consultation page (`/contact`) with WhatsApp & Email concierge card + AppointmentForm (no call option) |
| `app/not-found.tsx` & `app/not-found.css` | Custom 404 page |
| `app/robots.ts` | Dynamic `robots.txt` generator |
| `app/sitemap.ts` | Dynamic `sitemap.xml` generator including all property slugs |

---

### `components/` — Modular UI Components (Each with Dedicated `.css`)
#### `components/layout/`
| Component | Purpose |
| :--- | :--- |
| `Header/Header.tsx` & `.css` | Transparent-to-solid sticky navbar with logo, links, and Book a Meeting CTA |
| `MobileMenu/MobileMenu.tsx` & `.css` | Full-screen mobile navigation drawer |
| `Footer/Footer.tsx` & `.css` | Custom Property Atelier footer with non-redirecting handling for blank social/credit URLs and legal modals |

#### `components/common/`
| Component | Purpose |
| :--- | :--- |
| `Container/Container.tsx` & `.css` | Responsive layout wrapper (`90%` width on desktop/tablet, `97%` width on mobile `<= 640px`) |
| `BrokerCoverage/BrokerCoverage.tsx` & `.css` | Property Atelier showcase for Operating Corridors, Property Types, and Builder Mandates |
| `Button/Button.tsx` & `.css` | Reusable editorial button/link component |
| `Breadcrumbs/Breadcrumbs.tsx` & `.css` | Page breadcrumb navigation |
| `SectionHeading/SectionHeading.tsx` & `.css` | Consistent eyebrow + serif heading block |
| `Reveal/Reveal.tsx` & `.css` | Framer Motion scroll reveal wrapper respecting `prefers-reduced-motion` |
| `ScrollToTop/ScrollToTop.tsx` & `.css` | Floating scroll-to-top button |
| `WhatsAppButton/WhatsAppButton.tsx` & `.css` | Floating WhatsApp concierge button |

#### `components/home/`
| Component | Purpose |
| :--- | :--- |
| `Hero/Hero.tsx` & `.css` | Asymmetric editorial hero with curved villa mask and floating consultant card |
| `FeaturedProperties/FeaturedProperties.tsx` & `.css` | Dark immersive property gallery carousel |
| `AchievementStrip/AchievementStrip.tsx` & `.css` | Open typographic statistics band |
| `SoldPortfolio/SoldPortfolio.tsx` & `.css` | Layered slanted sold property showcase |
| `Testimonials/Testimonials.tsx` & `.css` | Editorial quotation + fanned photo stack |
| `ConsultantStory/ConsultantStory.tsx` & `.css` | Optional consultant story block |
| `ContactCTA/ContactCTA.tsx` & `.css` | Full-width architectural conversion banner |

#### `components/property/`
| Component | Purpose |
| :--- | :--- |
| `PropertyCard/PropertyCard.tsx` & `.css` | Property card with arched tall variant and non-clipped bottom-left badges |
| `PropertyFilters/PropertyFilters.tsx` & `.css` | Multi-criteria property filter bar with mobile icon toggle |
| `PropertyGrid/PropertyGrid.tsx` & `.css` | Client-side filtered property grid |
| `PropertyGallery/PropertyGallery.tsx` & `.css` | Interactive image gallery on property detail pages |
| `PropertySpecifications/PropertySpecifications.tsx` & `.css` | Architectural specs, amenities, and highlights |
| `PropertyEnquiry/PropertyEnquiry.tsx` & `.css` | **Inline Property Enquiry Form** with Google Sheets sync, `WhatsApp` / `Email` / mobile-only `Call` modes, and `Submit Enquiry Only` |
| `SoldPortfolioBrowser/SoldPortfolioBrowser.tsx` & `.css` | Sold portfolio browser with mobile expandable filter icon toggle |
| `RelatedProperties/RelatedProperties.tsx` & `.css` | Related listings strip on property detail pages |

#### `components/forms/`, `components/about/`, `components/testimonials/`
| Component | Purpose |
| :--- | :--- |
| `forms/AppointmentForm/AppointmentForm.tsx` & `.css` | Contact page consultation form (`WhatsApp` & `Email` only + `Submit Enquiry Only` + Google Sheets sync) |
| `about/ConsultantProfile/ConsultantProfile.tsx` & `.css` | Consultant bio and portrait on `/about` |
| `about/ProfessionalStory/ProfessionalStory.tsx` & `.css` | Philosophy pillars and career timeline on `/about` |
| `about/Specializations/Specializations.tsx` & `.css` | Advisory specializations and credentials on `/about` |
| `testimonials/TestimonialFeature/TestimonialFeature.tsx` & `.css` | Highlighted client story on `/testimonials` |
| `testimonials/TestimonialSlider/TestimonialSlider.tsx` & `.css` | Interactive testimonial browser on `/testimonials` |

---

### `public/` — Static Assets
| Folder | Purpose |
| :--- | :--- |
| `public/icons/favicon.svg` | Site favicon |
| `public/images/branding/logo.svg` | Brand monogram SVG |
| `public/images/architecture/` | Hero, CTA, and architectural mood photography |
| `public/images/consultant/` | Consultant portrait (`rahul-mehta.jpg`) |
| `public/images/properties/` | Active property listing photographs |
| `public/images/sold/` | Sold portfolio photographs |

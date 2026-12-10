# SAGA Inventory — Design System & Homepage Direction

## 1. Design concept

**Concept:** Midnight & Teal  
**Appearance:** Light enterprise layout  
**Accent intensity:** Bold  
**Personality:** Confident, modern, clear, dependable and business-focused.

The visual system combines a light, spacious SaaS marketing layout with deep teal hero/feature moments and strong teal calls to action. It should feel like a credible business operations platform—not a crypto landing page, gaming product or generic template.

## 2. Brand palette

| Token | Hex | Intended use |
|---|---|---|
| Deep Teal | `#102A2A` | Dark hero panels, dark feature bands, footer |
| Teal | `#0F766E` | Primary buttons, links, active states |
| Mint | `#2DD4BF` | Highlights, small accents, chart details |
| Soft Mint | `#F0FDFA` | Tinted section backgrounds and feature surfaces |
| White | `#FFFFFF` | Main cards and clean surfaces |
| Main text | `#102A2A` | Headings and primary body text |
| Secondary text | `#526565` | Supporting copy |
| Border | `#DCE8E5` | Dividers, card outlines |
| Page background | `#FFFFFF` | Main page canvas |
| Muted background | `#F6FAF9` | Alternating content sections |
| Success | `#15803D` | Positive demo/status states |
| Warning | `#B45309` | Warning states |
| Danger | `#B91C1C` | Error/destructive states |

Use the supplied hex values consistently through CSS variables or design tokens. Do not introduce unrelated bright colors.

## 3. Typography

- Use a clean modern sans-serif such as Inter or a system sans-serif stack.
- Strong, concise headings with clear hierarchy.
- Body copy should be comfortably readable and not overly dense.
- Use restrained letter spacing. Avoid oversized all-caps paragraphs.
- Use tabular numerals for dashboard metrics where appropriate.

## 4. Visual language

- Spacious sections and strong alignment.
- Rounded cards, restrained borders and subtle shadows.
- Bold teal primary buttons with clear hover/focus states.
- Use product UI screenshots as the main visual proof.
- Use simple line icons consistently.
- Use subtle motion only where it helps explain the interface.
- Avoid excessive gradients, glassmorphism, floating decorative blobs and unnecessary animation.
- Avoid fake dashboard charts or fabricated customer logos/testimonials.

## 5. Homepage structure

### A. Navigation

- SAGA wordmark/logo.
- Links: Product, Features, How It Works, Roles.
- Primary action: Contact Our Team.
- Mobile navigation must be keyboard accessible and usable without hover.

### B. Hero

Suggested copy:

**Eyebrow:** BUSINESS OPERATIONS, CONNECTED  
**Headline:** Take Control of Your Business Operations.  
**Supporting text:** One platform to manage inventory, sales, customers, payments, and deliveries — with greater visibility and control.  
**Primary CTA:** Explore Interactive Demo  
**Secondary CTA:** Contact Our Team

Visual direction:
- Light or soft-mint canvas with a deep-teal visual anchor.
- Show a genuine, approved screenshot of the actual SAGA dashboard.
- Do not fabricate dashboard data and present it as a real customer environment.
- A small mint accent can draw attention to key interface details.

### C. Product overview

Explain that SAGA brings key operational activities into one organized system. Keep the copy concise and business-oriented.

### D. Feature modules

Show only verified capabilities:
- Products and inventory
- Customers and suppliers
- Sales and receipts
- Payments and outstanding balances
- Packaging and delivery operations
- Returns and operational costs
- Reports and dashboard summaries
- User roles and activity history

Each feature card should include a short explanation and, where available, a real product screenshot/crop.

### E. Product showcase

- Use genuine screenshots from the live application, captured with permission.
- Prefer large, legible screenshots over decorative mockups.
- Label each screenshot accurately (e.g. Dashboard, Products, Sales).
- Crop responsibly; do not expose real names, phone numbers, addresses, transaction IDs or business figures.
- If screenshots are not yet supplied, use a clearly marked neutral placeholder—not invented UI presented as real.

### F. Interactive demo

- Provide a guided, safe demo using synthetic data.
- Suggested demo views: Dashboard, Products, Sales, Customers, Packaging/Delivery.
- Clearly label the experience “Interactive demo — sample data”.
- Actions may update local demo state only.
- Do not connect this demo to production services.

### G. How it works

Explain the verified operational sequence:

Product setup → Customer record → Sale → Stock deduction → Sales history/receipt → Packaging → Delivery assignment → Delivery outcome/payment collection → Dashboard/report updates.

Avoid implying every step is automatic if the application requires staff action.

### H. Roles and access

Explain:
- Admin: broad system access, analytics, settings and user administration.
- Moderator: day-to-day product, customer, sales, packaging and delivery work; no admin analytics or sensitive settings.
- Rider: access to assigned deliveries.

### I. Business control / visibility

Explain dashboard summaries and operational visibility carefully. Do not describe the software as formal accounting software or claim audited financial reporting.

### J. Final CTA and footer

- Clear contact action that opens the approved email destination.
- Contact details must come from owner-approved configuration.
- Include product name and concise positioning.
- Add privacy/legal links only when real pages exist.

## 6. Layout and responsive behavior

- Desktop: generous max-width content container; balanced text and screenshot compositions.
- Tablet: reduce columns and spacing without shrinking screenshots excessively.
- Mobile: single-column flow, readable headings, full-width primary CTA where useful, horizontal overflow avoided.
- Navigation collapses into an accessible menu.
- Tables and demo screens must have mobile-friendly alternatives.

## 7. Accessibility

- Meet WCAG 2.1 AA contrast where practical.
- All interactive controls must be keyboard operable.
- Visible focus indicators.
- Semantic headings and landmarks.
- Meaningful alt text for product screenshots.
- Do not communicate status by color alone.
- Respect reduced-motion preferences.

## 8. Design acceptance checklist

- [ ] Midnight & Teal palette used consistently.
- [ ] Light enterprise layout with bold teal accents.
- [ ] Real SAGA logo/mark used if supplied and approved.
- [ ] Genuine app screenshots used, or clearly marked placeholders.
- [ ] No fabricated testimonials, client logos or metrics.
- [ ] Mobile layout reviewed.
- [ ] Keyboard focus and contrast reviewed.


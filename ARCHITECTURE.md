# Marketing Website Architecture

## 1. Separation principle

The marketing website must be a separate project with its own repository, deployment and configuration.

The existing SAGA Inventory repository and production environment are read-only references for this project. Do not modify them.

## 2. Recommended stack

Recommended default:
- React
- TypeScript
- Vite
- Tailwind CSS
- Vercel for hosting

Use the simplest implementation that satisfies the marketing requirements. Do not add a backend or database unless an approved requirement needs one.

## 3. Suggested project structure

```text
saga-inventory-marketing/
├── public/
│   ├── images/
│   └── screenshots/
├── src/
│   ├── components/
│   ├── sections/
│   ├── data/
│   ├── pages/
│   ├── styles/
│   └── main.tsx
├── docs/
│   ├── README.md
│   ├── PROJECT_OVERVIEW.md
│   ├── DESIGN.md
│   ├── CONTENT_GUIDELINES.md
│   ├── PRODUCT_REFERENCE.md
│   ├── ARCHITECTURE.md
│   ├── SECURITY_AND_PRIVACY.md
│   ├── IMPLEMENTATION_PLAN.md
│   └── AGENTS.md
└── package.json
```

The final structure may change if there is a clear technical reason. Keep components maintainable and avoid building a complex framework for a single marketing site.

## 4. Demo architecture

Preferred first implementation: a client-side demo with local, synthetic seed data.

- Store sample data in clearly named demo fixtures.
- Keep demo actions in local state.
- Simulate actions such as search, filters, navigation, stock changes or status changes only within the demo.
- Add a persistent visible “Sample data” label.
- Never use production credentials, API URLs, database access or authentication tokens.
- Do not make the demo appear to be a live customer account.

If a server-side enquiry form is needed, use a separately approved provider or a dedicated serverless endpoint with server-side validation and spam protection. Do not reuse the inventory app's privileged API.

## 5. Screenshot and asset strategy

- Obtain screenshots from the real running SAGA application.
- Ask the owner to provide approved screenshots or capture them in a controlled environment.
- Redact all real personal, customer, supplier, financial and operational data.
- Store only sanitized assets in this repository.
- Do not scrape or copy private app data.
- Do not use fabricated interface screens as if they were real SAGA screenshots.

## 6. Configuration

Keep public configuration separate from secrets. Any contact destination, analytics ID or demo-request provider should be configurable.

Never put Supabase service-role keys, private API secrets, production tokens or credentials in frontend environment variables.

## 7. Deployment

- Deploy to a new, separate Vercel project.
- Use a separate domain/subdomain from the live inventory application.
- Do not change DNS or deployment settings for the production inventory app without explicit authorization.
- Preview deployment first; verify links, forms, screenshots, responsive behavior and metadata before production release.


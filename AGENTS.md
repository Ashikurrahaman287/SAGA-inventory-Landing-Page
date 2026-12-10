# Instructions for AI Coding Agents

You are working on the **SAGA Inventory public marketing website**.

## Mandatory context

SAGA Inventory is already developed and actively used by staff. Your assignment is to build a separate public marketing website that showcases the existing product.

## Absolute project boundary

- Work only in the marketing website repository.
- Never edit the existing SAGA Inventory application repository.
- Never change its database, Supabase project, schema, RLS policies, auth, APIs, serverless functions, business logic, workflows or deployment.
- Do not create a new inventory application.
- Do not connect the public website or demo to production data.
- If a task appears to require touching the production app, stop and ask for explicit authorization.

## Before every task

- Read `README.md`, `PROJECT_OVERVIEW.md`, `DESIGN.md` and the relevant reference documents.
- Inspect the current branch, working tree and project structure.
- Identify the exact files you intend to change.
- Do not overwrite existing work without inspecting it.

## Product truth

Use `PRODUCT_REFERENCE.md` and `CONTENT_GUIDELINES.md`. Do not invent features, integrations, metrics, testimonials, certifications, pricing, security guarantees or customer claims. If a claim is uncertain, leave it out and ask the owner.

## Design truth

Follow `DESIGN.md`:
- Midnight & Teal palette.
- Light enterprise layout.
- Bold teal accents.
- Clean typography, generous spacing and restrained motion.
- Real application screenshots only when supplied and sanitized.

## Demo safety

- Synthetic data only.
- Local simulated interactions only unless a separate isolated demo backend is explicitly approved.
- Clearly label demo content as sample data.
- Never call production APIs or use production credentials.

## Code quality

- Use TypeScript types appropriately.
- Keep components focused and reusable.
- Avoid unnecessary dependencies.
- Keep secrets out of client-side code.
- Provide accessible labels, keyboard interaction and focus states.
- Handle loading, empty, success and error states where relevant.
- Do not leave broken buttons or fake links.

## Task discipline

Follow `IMPLEMENTATION_PLAN.md` one task at a time. Do not start the next task until the owner says “next” or otherwise approves it.

At the end of each task, report:
1. What changed.
2. Files created/modified.
3. Checks/tests run and results.
4. Any assumptions or owner inputs needed.
5. Confirmation that the production inventory application was not modified.


# Implementation Plan — One Task at a Time

Work sequentially. Do not skip ahead or combine major tasks. After each task, summarize files changed, tests run, and anything requiring owner input.

## Task 0 — Repository setup and read-only discovery
- Confirm this is a new marketing-site repository.
- Record repository URL, branch and current status.
- Read all project documentation.
- Inspect existing assets only as references.
- Do not modify the existing inventory repository.
- Report missing inputs (logo, screenshots, contact destination, domain).

**Acceptance:** written confirmation that the marketing project is separate and the production app is untouched.

## Task 1 — Project foundation
- Set up React + TypeScript + Vite + Tailwind.
- Configure formatting/linting if appropriate.
- Add design tokens from `DESIGN.md`.
- Create a clean responsive app shell.

**Acceptance:** app runs locally and design tokens are centralized.

## Task 2 — Navigation and hero
- Build responsive navigation.
- Build the hero using approved copy.
- Add CTA links with working destinations or clearly marked temporary placeholders.
- Use an approved product screenshot or a visibly labelled placeholder.

**Acceptance:** hero works on desktop and mobile; no unsupported claims.

## Task 3 — Product overview and feature sections
- Build overview and feature modules from `PRODUCT_REFERENCE.md`.
- Use consistent icons and concise business language.
- Do not add unverified modules.

**Acceptance:** every feature is traceable to the product reference or owner approval.

## Task 4 — Real product showcase
- Add owner-supplied sanitized screenshots.
- Add captions and accessible alt text.
- Ensure screenshots are legible and responsive.

**Acceptance:** no private data appears in published assets.

## Task 5 — How it works and roles
- Explain the documented workflow.
- Add Admin, Moderator and Rider role cards.
- Avoid claims of automatic behavior unless verified.

**Acceptance:** workflow and permissions match the product reference.

## Task 6 — Interactive demo
- Build a guided demo using synthetic local data.
- Add sample-data labels and reset behavior.
- Simulate only safe local actions.

**Acceptance:** no production API, database, credentials or live actions are used.

## Task 7 — Demo request/contact
- Confirm destination and required fields with owner.
- Implement validation, success and error states.
- Add spam protection if a backend/provider is used.

**Acceptance:** test submission reaches only the approved destination.

## Task 8 — Polish, accessibility and SEO
- Check responsive layouts.
- Check keyboard navigation, focus, contrast and reduced motion.
- Add title, description, social metadata and favicon.
- Optimize image sizes and loading.

**Acceptance:** no critical accessibility, layout or console errors.

## Task 9 — Preview deployment and release review
- Deploy to a new Vercel project.
- Verify production build and preview.
- Check forms, links, screenshots, mobile layout and network requests.
- Confirm no changes were made to the inventory app.

**Acceptance:** owner approves preview before public domain launch.

## Working protocol

For each task:
1. Inspect before editing.
2. State the intended scope.
3. Make only changes required for that task.
4. Run relevant checks.
5. Report changed files and results.
6. Stop and wait for “next” before starting the next task.


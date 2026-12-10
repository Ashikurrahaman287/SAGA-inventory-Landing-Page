# Product Reference — Verified Scope

This file summarizes the existing SAGA Inventory product based on its repository documentation. It is a marketing reference, not a replacement for checking the current running application.

## Product summary

SAGA Inventory is a web-based inventory and operations system for small teams, with organization-scoped Admin, Moderator and Rider workflows.

## Modules

### Products and inventory
- Product catalog and categories.
- Stock adjustments.
- Low-stock reporting.

### Business records
- Customer records.
- Supplier records.
- Seller records.

### Sales and payments
- Sales records.
- Receipts.
- Outstanding balances.
- Payment collection.

### Packaging and delivery
- Packaging workflows.
- Delivery workflows.
- Rescheduling and cancellation.
- Rider assignment/assigned-delivery workflow.

### Other operations
- Returns.
- Operational costs.
- Reports and dashboard summaries.
- Role-based access and audit history.
- Transactional email/SMS integrations.

## Roles

| Role | Documented access |
|---|---|
| Admin | All modules, analytics, settings and user administration |
| Moderator | Products, customers, sales, packaging and delivery; no admin analytics or sensitive settings |
| Rider | Assigned deliveries only |

Do not imply a role has permissions beyond these documented boundaries.

## Dashboard terminology

Documented dashboard metrics include:
- Total sales
- Revenue (not cash collected)
- Payments due
- Gross profit
- Net profit (operational estimate)
- Stock value
- Low stock
- Returns
- Fulfillment
- Top products

Use careful explanatory labels. Do not present the net profit estimate as formal accounting output.

## Workflow summary

A documented high-level workflow is:

1. Set up products.
2. Maintain customer records.
3. Record a sale.
4. Reflect the related stock deduction.
5. Review sales history and receipts.
6. Process packaging.
7. Assign/manage delivery.
8. Record delivery outcome and payment collection as applicable.
9. Review dashboard and report summaries.

Check the current application before describing a step as automatic.

## Technical background (for internal project understanding)

The existing application repository documents:
- React, TypeScript, Vite and Tailwind CSS 4.
- Supabase Auth and PostgreSQL.
- Vercel Functions.
- Organization-scoped authorization/RLS.
- Server-side API access and role checks.
- Vitest, React Testing Library and Playwright.

This is background context only. The marketing website must remain a separate application and deployment.

## Product verification note

Repository documentation may lag behind the deployed product. Before publishing screenshots or detailed claims, verify them against the currently running application with the product owner.


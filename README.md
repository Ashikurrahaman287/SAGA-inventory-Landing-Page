# SAGA Inventory — Marketing Website

This repository contains the public marketing website for SAGA Inventory. It presents the existing product, showcases approved screenshots, provides a synthetic interactive demo, and offers a demo-request form interface.

This project is separate from the operational SAGA Inventory application. It does not connect to production databases, APIs, authentication, or credentials.

## Technology

- React 19
- TypeScript
- Vite
- ESLint
- Static Vite deployment

## Setup

```powershell
npm install
npm run dev
```

Open the local address printed by Vite.

## Validation

```powershell
npm run lint
npm run build
npm run preview
```

## Project Structure

```text
public/screenshots/  Approved application screenshot assets
src/App.tsx          Homepage sections and local interactive demo
src/index.css        SAGA design tokens and responsive styles
TASK/                Implementation task specifications
```

## Submission Status

The demo-request form validates input but does not submit to a live service. Live submission remains disabled until an approved form provider or serverless endpoint is supplied.

## Project Boundary

Do not modify or connect this site to the operational SAGA Inventory application. Synthetic demo data is local to the marketing website and reset behavior does not affect production systems.


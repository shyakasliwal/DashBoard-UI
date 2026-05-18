# Dashboard UI — Checkout / Billing

Pixel-aligned React checkout screen built from the Figma reference (billing form + order summary).

## Stack

- React 18
- Vite 5
- Tailwind CSS 3
- Inter (Google Fonts)

## Design tokens (Figma)

| Token | Value |
|-------|--------|
| Primary | `#1A73E8` |
| Page background | `#F8FAFC` |
| Card surface | `#FFFFFF` |
| Input background | `#F3F4F6` |
| Text primary | `#1F2937` |
| Text muted | `#6B7280` |
| Border | `#E5E7EB` |
| Upgrade CTA | `#F59E0B` |

Tokens live in `tailwind.config.js` and `src/theme/tokens.js`.

## Component structure

```
src/components/
  Navbar.jsx
  BackLink.jsx
  BillingForm.jsx
  PlanSummaryCard.jsx
  PaymentDetails.jsx
  CheckoutSidebar.jsx
  CheckoutPage.jsx
  ui/          # Card, Button, InputField, SelectField
  icons/       # SVG icons
```

## Scripts

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview
```

## GitHub submission

This environment cannot send email or create a repository on your GitHub account. To submit:

1. Create a new repo on GitHub (e.g. `dashboard-ui-checkout`).
2. From this folder:

```bash
git init
git add .
git commit -m "Add Figma-aligned checkout billing UI"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

3. Email the repository URL: `https://github.com/YOUR_USERNAME/YOUR_REPO`

If you share your Figma file link, tokens can be updated to match inspect values exactly.

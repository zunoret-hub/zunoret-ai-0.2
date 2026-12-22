# ZUNORET AI — Shopify Dropshipping Command Center

A responsive Next.js starter for a premium black-and-gold ecommerce operations dashboard.

## Included
- Dashboard overview and agent console
- Product research workspace with scoring and profit calculator
- Listing studio for SEO title, description and pricing
- Shopify connection status/API route scaffold
- DSers integration boundary and safe import workflow notes
- Server-side environment variable template

## Important integration boundaries
- This project is a deployable starter, not a connected production AI service yet.
- Shopify Admin API credentials and OAuth app setup are required before store writes.
- DSers Free does not provide a general-purpose public API for arbitrary autonomous imports. Use its supported import/fulfillment workflow; do not automate browser clicks or store DSers passwords.
- Product sourcing requires a real supplier data source/API. The included research screen is a workspace and scoring scaffold, not live AliExpress inventory.
- Publishing is intentionally approval-gated until supplier, shipping, costs, variants, and image rights have been verified.

## Run locally
1. Install Node.js 20+.
2. `npm install`
3. Copy `.env.example` to `.env.local` and fill in credentials.
4. `npm run dev`

## Deployment
Deploy to Vercel or another Node hosting provider. Add secrets in the hosting dashboard, never in client-side code.

## Next integration steps
1. Create a Shopify custom app / public app and configure OAuth plus required Admin API scopes.
2. Implement Shopify OAuth callback and encrypted token storage for your shop.
3. Choose a supported supplier data provider. AliExpress/DSers access depends on your account and current partner/API eligibility.
4. Add an AI provider key server-side and implement research/listing endpoints.
5. Test with draft products; only enable publish after end-to-end validation.

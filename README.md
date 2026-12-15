# LodgePNW · Hospitality edition

This is a Vite + React project for the existing LodgePNW Vercel project. Use Node 22 or newer. Run npm ci, npm run build and npm run preview. The build creates six pre-rendered pages in dist. Vercel uses clean URLs for /stays, /weddings, /retreats, /wineries and /experiences. Use those paths in email signatures after publishing.

Hospitality.tsx and content.ts handle the new pages. studio.css imports existing local fonts and styling through the entry point and stylesheet. The original components remain under src. Rebuild the illustration with node scripts/art.mjs and move public/cascades.svg to cascades.svg if you change the drawing. No client photos or fake testimonials are used.

The production request form uses the existing FormSubmit destination and honors VITE_FORMSUBMIT_ID. The standalone preview disables submission. Run node check.mjs for mock submission and sample logic checks. The optional test-site.mjs checks local dist assets through Playwright with all network requests intercepted. It expects Chrome in the standard macOS Applications folder. The local browser runtime was unavailable during packaging.

Deploy from a preview branch in the existing project. Verify the domain, routes, form configuration and visuals before promotion. Keep the prior production deployment available for rollback. Never upload local credentials, .env files or .vercel settings.

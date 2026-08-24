# Albaraa Alsayed — iOS Portfolio

A responsive, single-page portfolio for native iOS developer Albaraa Alsayed. It follows the project design system and presents three evidence-based case studies: NutriScan, Shopify E-Commerce iOS, and SportsApp.

## Structure

- `app/page.tsx` — content, separate education/certification/experience sections, active navigation, reveal behavior, and accessible mobile menu
- `app/globals.css` — design tokens, responsive layout, animation, and reduced motion
- `public/images` and `public/fonts` — local media and Manrope
- `CONTENT.md` — approved facts, roles, links, and assets
- `QA.md` — release checks

## Development

Codex uses project-local packages; no global installation is required.

```sh
pnpm dev
pnpm build
```

Project content lives in the `projects` array in `app/page.tsx`. Keep claims tied to repository or CV evidence. Deployment is configured through `.openai/hosting.json` and requires explicit approval before public publishing.

The header theme control cycles through System, Light, and Dark. The preference is stored in the browser; System follows the operating-system color scheme live.

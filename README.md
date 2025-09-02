# Ecommerce Store

A modern, performant ecommerce storefront built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Headless UI, Radix UI primitives, Zustand for client state, and a small server action layer for data access.

## Key Features

- Product & catalogue listing pages with filter components (desktop & mobile variants)
- Category browsing
- Product detail page with image gallery & preview modal
- Client cart (Zustand store) with optimistic UI & toast notifications
- Responsive design (mobile-first) using Tailwind CSS 4
- Reusable UI primitives (buttons, inputs, modals, tabs, carousel, badges)
- Centralized currency formatting & utility helpers
- Modular actions layer for data fetching / server interaction

## Tech Stack

- Framework: Next.js 15 (App Router & Server Components)
- Language: TypeScript
- UI & Styling: Tailwind CSS v4, CSS Modules (globals), Radix UI, Headless UI
- State: Zustand (cart + preview modal)
- HTTP / Utils: Axios, query-string, clsx, class-variance-authority, tailwind-merge
- Carousel: Embla + autoplay plugin
- Icons: lucide-react
- Notifications: react-hot-toast

## Project Structure (simplified)

```text
actions/        // Server action utilities (data fetching abstractions)
app/(routes)/   // Route segments (cart, catalogues, categories, product, products)
components/     // Reusable UI + domain components (gallery, navbar, etc.)
hooks/          // Client hooks (cart, preview modal)
lib/            // Generic utilities (formatting, helpers)
providers/      // Context-like providers (modal, toast)
public/         // Static assets
types.ts        // Shared TypeScript types (extend as needed)
```

## Data Layer

Currently data access is abstracted behind files in `actions/` (e.g. `get-products.tsx`). Replace placeholder implementations with real API / DB calls (REST, GraphQL, Prisma, etc.). Keep these side-effectful operations server-only where possible.

## State Management

Zustand stores (`use-cart.ts`, `use-preview-modal.ts`) encapsulate client-only UI state. Avoid leaking implementation details—expose minimal selectors & actions.

## Styling Conventions

- Tailwind utility-first styling (Tailwind v4)
- `class-variance-authority` for variantable components
- `tailwind-merge` to safely compose class strings
- Keep global overrides inside `app/globals.css` only when necessary

## Accessibility

- Prefer semantic HTML in components
- Ensure interactive components have proper aria attributes (e.g. modal, carousel tabs)
- Validate focus trapping & keyboard navigation in modal components

## Performance Notes

- Server Components default where possible; mark client components with `"use client"`
- Lazy load heavy interactive UI (carousels, modals) if they grow
- Keep bundle lean: avoid unnecessary client libraries

## Getting Started

Prerequisites: Node.js 18+ (LTS recommended) & npm (or pnpm/yarn if you adapt the scripts).

Install dependencies:

```bash
npm install
```

Run dev server:

```bash
npm run dev
```

Visit: <http://localhost:3000>

Build production:

```bash
npm run build
```

Start production server:

```bash
npm start
```

Lint:

```bash
npm run lint
```

## Environment Variables

No required environment variables are defined yet. When introducing real data sources, document them here (e.g. `NEXT_PUBLIC_API_URL`, `DATABASE_URL`).

## Adding a New Route

1. Create a segment inside `app/(routes)/<segment>/page.tsx`
2. Use a server component for data fetching or an action for reuse
3. Add UI components under a colocated `components/` folder if they are route-specific

## Modals & Providers

`providers/` supplies top-level context & portals (e.g. for modals / toasts). Register new global providers here to avoid deeply nested trees.

## Extending the Cart

- Persist cart (optional) by hydrating Zustand store from `localStorage` in a client effect
- Add derived selectors for totals, quantities
- Introduce server sync (auth required) via optimistic updates + reconciliation

## Testing (Suggested Next Steps)

Add:

- Unit tests for utilities in `lib/`
- Component tests (e.g. with Testing Library + Jest / Vitest)
- Playwright for basic journey (browse -> add to cart -> view cart)

## Deployment

Optimized for Vercel:

1. Push repo to Git provider
2. Import in Vercel dashboard
3. Configure environment variables (if any)
4. Trigger production build

## Contributing

1. Fork & create a feature branch
2. Maintain consistent coding style (ESLint passes)
3. Write or update tests where relevant
4. Open PR with concise description & screenshots (UI changes)

## License

License not yet specified. Add an SPDX-compliant license (e.g. MIT) before public release.

## Roadmap Ideas

- Product search & sorting
- Authentication & user accounts
- Persistent server-backed cart / wishlist
- Checkout & payment integration
- Image optimization pipeline
- Internationalization (i18n) & multi-currency

## Acknowledgements

Built with the excellent Next.js ecosystem & open-source UI libraries.

---

Feel free to adapt this README as the project evolves.


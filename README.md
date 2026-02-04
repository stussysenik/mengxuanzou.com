# mengxuanzou.com

Personal landing page for Mengxuan Zou — filmmaker, sound designer, and visual storyteller.

## Design

M83 "Resurrection" album-inspired dark aesthetic featuring:

- **Deep black background** (`#0A0A0A`) with cinematic red typography
- **Film grain overlay** — CSS-only SVG noise effect with subtle animation
- **Cinematic loading screen** — Gradient line animation with blinking cursor
- **Multi-font system:**
  - Inter Variable — Main title and body
  - DM Sans — mxzou.com link
  - IBM Plex Sans — stussysenik.com link
- **Sharp WIP badge** — Red glow on hover
- **Reduced motion support** — Respects `prefers-reduced-motion`

## Tech Stack

- [SvelteKit](https://kit.svelte.dev/) — Full-stack framework
- [Tailwind CSS v4](https://tailwindcss.com/) — Utility-first styling
- [Bun](https://bun.sh/) — JavaScript runtime & package manager
- Static adapter for deployment

## Development

```bash
# Install dependencies
bun install

# Start dev server
bun run dev

# Build for production
bun run build

# Preview production build
bun run preview
```

## License

All rights reserved © Mengxuan Zou

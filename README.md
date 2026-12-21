# VectorMotion

209 free, animated React dashboard blocks for finance, AI/ML, education, healthcare, and e-commerce. Built with Tailwind CSS, Motion, and Recharts.

Browse them at [vectormotion.dharmeshgurnani.com](https://vectormotion.dharmeshgurnani.com).

## Use a block

In a project set up with [shadcn/ui](https://ui.shadcn.com/docs/installation):

```bash
npx shadcn@latest add https://vectormotion.dharmeshgurnani.com/registry/finance-mrr-card.json
```

Each block is a single file, so you can also copy it from `src/components/vectormotion/blocks`.

## Run the site locally

```bash
pnpm install
pnpm dev
```

The block registry in `public/registry` is generated from the source files each time you run `pnpm dev` or `pnpm build`.

Analytics are off by default. Set `NEXT_PUBLIC_GA_ID` or `NEXT_PUBLIC_CLARITY_ID` to turn them on.

## License

[MIT](LICENSE)

# Melo Kaji personal website

A clean, editorial personal website starter built with Next.js App Router, TypeScript and CSS. The content is deliberately honest and easy to refine.

## Included

- Home, About, Work, Journal, Services and Contact pages
- Live venture links to Fortex Forge and Wagora
- Project status labels and an experiment placeholder for Socialli
- AI-assisted design and development positioning
- SEO metadata, Person structured data, sitemap and robots configuration
- Responsive layout and portrait placeholders

## Run locally

Requirements: Node.js 20.9+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before launch

1. Replace the portrait placeholders with Melo's own photographs. Add files under `public/images/` and update the relevant placeholder blocks in `app/page.tsx` and `app/about/page.tsx`.
2. Set `NEXT_PUBLIC_CONTACT_EMAIL` in your Vercel environment variables to the public contact email you want to use.
3. Confirm the final wording and project statuses, especially Wagora's current stage and Socialli's public description.
4. Confirm social profile URLs and add them to `components/site-footer.tsx` when supplied.
5. Verify domain ownership and configure `themelokaji.com` in Vercel.
6. Test all links and contact details on mobile and desktop before launch.

## Environment variables

Copy `.env.example` to `.env.local` if you want to configure local environment values.

- `NEXT_PUBLIC_CONTACT_EMAIL`: optional public contact email. When set, email links appear on the footer and Contact page.

## Editing content

- Homepage copy: `app/page.tsx`
- About: `app/about/page.tsx`
- Work and venture descriptions: `app/work/page.tsx`
- Services: `app/services/page.tsx`
- Journal introduction: `app/journal/page.tsx`
- Global design: `app/globals.css`

The Journal is intentionally a launch-ready placeholder rather than seeded with fabricated articles. Add real MDX content and a publishing workflow when you are ready to publish regularly.

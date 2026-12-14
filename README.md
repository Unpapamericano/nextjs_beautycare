# Beauty care landing page with Next.js and Tailwind CSS

A German-language foot care and nail design landing-page prototype built with React, TypeScript and the Next.js App Router. The source shows how a single route composes a hero section, guides, features and shared navigation.

## Explore the implementation

- [Home route](app/page.tsx) — composition and section order.
- [Shared layout](app/layout.tsx) — page metadata, navigation and footer.
- [Hero component](components/Hero.tsx) — typography, imagery and German introductory copy.
- [Package manifest](package.json) — framework versions and development commands.

## Local development

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run build` to check a production build on your machine. The repository is a frontend study. Appointment handling, payments and a live business service are outside its scope.

[Engineering portfolio](https://github.com/Unpapamericano/engineering-portfolio)

## Verify what a crawler and a reader receive

After building, run `node --test scripts/check-page.mjs`. The checks inspect the generated homepage HTML for its German language declaration, main landmark, primary heading, document title, description and Open Graph title. These checks cover information available before JavaScript hydration.

The same technique works for an analytics dashboard's public methodology page. Explain the metric and its source in rendered text so readers can evaluate a chart independently of its interactive controls. Search indexing and traffic require separate observation after deployment. [Next.js metadata](https://nextjs.org/docs/app/getting-started/metadata-and-og-images) · [Google Search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

For a deployment, set SITE_URL to the public homepage URL before building. The build uses it for canonical and social references. A local build uses localhost and omits the canonical link.

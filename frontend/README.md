# VAS Spectrometers Frontend

Responsive React and Vite concept site for VAS Spectrometers. The frontend uses Tailwind CSS v4, React Router, Motion for scroll reveals, and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

## Available commands

- `npm run dev` starts the Vite development server.
- `npm run lint` runs ESLint.
- `npm run build` creates the production bundle in `dist/`.
- `npm run preview` serves the built bundle locally.

## Structure

```text
src/
  components/
    home/       Homepage sections
    layout/     Shared header, footer, and route layout
    products/   Product cards and instrument illustrations
    ui/         Shared page heading and reveal components
  data/         Product and application content
  pages/        Route-level pages
  styles/       Shared component styles and homepage styles
```

## Routes

- `/` homepage
- `/products` product catalogue with category filters and search
- `/products/:slug` product details
- `/applications` application and alloy family explorer
- `/about` company story and milestones
- `/contact` contact details and an email-draft form

The contact form currently opens the visitor's email application and does not store submissions. Connect it to the Express API before using the site to collect leads. Product content and specifications are demo content based on the supplied company booklet and should be confirmed by VAS before publication.

Product photography is stored locally in `public/assets/products/` and was downloaded from the public VAS Spectrometers website for this concept. Confirm company approval before publishing the images.

When deploying the app, configure the web server to serve `index.html` for unknown paths so direct visits to React Router URLs load correctly.

# Lufam Business Group PLC website

React + Vite front end. Multi-page site: Home, About, Products (catalogue + 5 category pages), Projects, Contact and a 404 page.

## Run locally

Requires Node.js 20 or newer.

```bash
cd frontend
npm install        # first time only
npm run dev        # development server at http://localhost:5173
```

To check the production version:

```bash
npm run build      # outputs to frontend/dist
npm run preview    # serves the build at http://localhost:4173
```

## Where things are

| What | Where |
| --- | --- |
| Company details, products, brands, wording | `src/data/site.js` |
| Pages | `src/pages/` |
| Page sections | `src/sections/` |
| Logos (official, do not redraw) | `public/brand/` |
| Font (Givonic) | `public/fonts/`, set up in `src/styles/fonts.css` |
| Photos | `public/images/` (illustrative stock photography from Unsplash) |

## Contact form

There is no server yet. The form checks the visitor's input, then opens their email app with the
enquiry addressed to `lufambusinessgroup@gmail.com`. It never claims a message was sent. To receive
enquiries directly, connect a backend or form service in `src/sections/Contact.jsx` (`handleSubmit`).

## Deploying

This is a single-page app. The host must send every unknown path (e.g. `/products/sanitary-ware`)
to `index.html`, otherwise direct visits to inner pages return a 404. On Netlify add a `_redirects`
file with `/* /index.html 200`. On Vercel and most other hosts this is a "rewrite all to index.html" setting.

## Before launch

- Givonic: `public/fonts/Givonic-Regular.woff2` is the free **demo** (personal use only, Regular only).
  Buy a commercial web licence, then add `Givonic-Bold.woff2` and enable the Bold block in `src/styles/fonts.css`.
- Replace stock photos with Lufam's own project and product photos where possible.

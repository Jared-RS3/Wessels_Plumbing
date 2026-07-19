# Wessels Plumbing

Marketing site for Wessels Plumbing — a React single-page app built with Vite.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # outputs to dist/
npm run preview  # serve the production build locally
```

## Structure

```
src/
  App.jsx              # page composition + shared state (menu, toast)
  data.js              # all site content (services, projects, FAQs, …)
  components/          # one component per section + shared Icon
  hooks/               # useReveal, useScrolledNav, useToast
  index.css            # design-system stylesheet
public/uploads/        # project & hero photos
```

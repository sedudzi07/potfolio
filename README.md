# Ernest Sedudzi Hodofe: portfolio

A single-page portfolio built with HTML, Tailwind CSS and plain JavaScript.

## Run it locally

Requires Node.js 20 or later.

```bash
npm install
npm run build
```

Open `index.html` in a browser. While editing, run `npm run dev` to rebuild the CSS on every save.

## Update the content

| To change | Edit |
| --- | --- |
| Projects | `js/projects.js` (instructions are at the top of the file) |
| Skills | The `<li>` items in the Skills section of `index.html` |
| Text and social links | `index.html` |
| Photo | Replace `images/profile.jpg` |
| Colours and fonts | `tailwind.config.js` |
| Contact form delivery | `FORM_ENDPOINT` at the top of `js/script.js` |

Without a `FORM_ENDPOINT`, the contact form opens a draft in the visitor's email app. Nothing is sent from the site itself.

## Build and deployment

`npm run build` generates `dist/output.css`, then copies the files visitors need into `public/`. Vercel reads these settings from `vercel.json`. Once the GitHub repository is connected to Vercel, every push to `main` deploys the site.

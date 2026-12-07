# AI Product Management Project: Demo Sites

Sample small-business websites showing the kind of site **Edward Palmquist Web Design** builds and sells. Made for IS 4496 (AI Product Management). Both businesses are fictional.

The two sites show how the designs have progressed:

| Site | What it is | Live link | Code |
| --- | --- | --- | --- |
| **Basin & Bean Coffee Co.** (Lab 12) | A one-page site for a Salt Lake City coffee shop | https://ai-product-management-project.vercel.app | repo root: `index.html`, `styles.css`, `script.js` |
| **Diamond Co.** (final prototype) | A multi-page store for a lab-grown diamond jeweler, with a holiday sale countdown, shape filter, appointment booking and order requests | https://diamond-co-demo.vercel.app | [`diamond-co/`](diamond-co/) |

## How it's built

- Static HTML, CSS and JS with no build step.
- Each site is its own Vercel project deployed from this GitHub repo. Every push to `main` redeploys both.
  - Basin & Bean: Vercel root directory is the repo root.
  - Diamond Co.: Vercel root directory is `diamond-co`.
- Diamond Co.'s forms are demo-only: they show a confirmation, but nothing is sent or stored and no payment is taken.

## Run locally

Open any `.html` file in a browser, or serve a folder:

```
python -m http.server 8000 --directory diamond-co
```

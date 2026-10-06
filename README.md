# Richie Karaburun static redesign

Static HTML, CSS, and JavaScript redesign of the source site. It uses local image assets documented in [ASSET-SOURCES.md](ASSET-SOURCES.md); the content audit is in [CONTENT-MAP.md](CONTENT-MAP.md).

## Run locally

Serve this directory with any static file server, then open its local URL. The page entry point is `index.html`.

## Deploy to Vercel

This project has no build step or dependencies. The checked-in [vercel.json](vercel.json) selects Vercel's **Other** framework preset and serves the repository root, including `index.html`, `styles.css`, `script.js`, and `public/assets/`.

To deploy, import this GitHub repository in Vercel and use the repository root as the project root. Leave the build command empty; no environment variables are required. Subsequent pushes to the connected branch can deploy automatically.

The contact form is a front-end demo only. It does not send or store submissions.

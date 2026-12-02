# The app's files

The owner's own files, kept in the project's Blocks Storage. Studio copied the brand's files into `public/brand/` before this run; the app uses those copies.

- Logo (light mode): `public/brand/logo.png` (222×227, image/png); stored at https://blocksdev.blob.core.windows.net/db99ed30d33e04cddb6ee0e15e5b31873/Public/90d6cca1-622e-4046-85bd-bf6be5cbf4a1/66cbb496-9570-4a2e-a776-15038b67fb7a/pikachu.png
- Logo (dark mode): `public/brand/logo-dark.png` (204×148, image/png); stored at https://blocksdev.blob.core.windows.net/db99ed30d33e04cddb6ee0e15e5b31873/Public/e1be909d-c541-4ffa-a083-c8c705124e41/3ee4ac7a-fbcf-493d-9e19-6e2c271d63c3/download-removebg-preview.png
- Favicon: `public/brand/favicon.png` (222×227, image/png); stored at https://blocksdev.blob.core.windows.net/db99ed30d33e04cddb6ee0e15e5b31873/Public/3c0202fb-16b0-44a7-b400-d3cfc811f61b/78201135-ff22-4b3a-81b0-50c6fe16fc43/pikachu.png

Rules:
- The brand is the logo: an <img> of `/brand/…` with alt="Ecommerce App" wherever the design shows the brand; never the app's name drawn as text instead. Swap to the dark logo in dark mode.
- Link the favicon from index.html.
- Never invent an image address. A picture listed above may be shown by its address.
- A picture people change in the app (a product photo, a cover) is a Storage file id field on the record, uploaded and read through the Blocks Storage SDK (the vendored storage skill), never a pasted address.

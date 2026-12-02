# Blocks usage for this run (T05, redrawn screens)

T05 redraws screens that already work. Nothing new is stored or guarded: the
records, roles, files and languages below stay exactly as built.

## T05 Rebuild the redrawn screens
- **Blocks work**
  - records (Product): read Public on the home window strip, products list and product page; write/edit/delete Custom for the Editor role (unchanged).
  - records (Home page text): read Public on the home page; editor-only changes (unchanged).
  - records (Order request): write Public from a product page; read/edit Custom for the Editor role (unchanged).
  - files (product photos): Blocks Storage file ids resolved to download addresses (unchanged).
  - roles (Editor): the `/editor` guard (unchanged).
  - languages: English words in module `app-2590e54d` only (unchanged).
- **The plan left out**: nothing new. Contact details on the footer are the design's samples, not the owner's, so they stay off; only the design's static shop copy is shown.
- **Skills**: no Blocks skill opened for this step: it is markup, styling and the theme only. The starter's plumbing and the vendored `blocks-data-gateway-crud` behaviour stay as they are.

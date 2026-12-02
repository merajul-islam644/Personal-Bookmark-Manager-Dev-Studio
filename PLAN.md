# PLAN

Order: branding & shell, data, then screens in the order users meet them.

## T01 The shop's pages open with the designs' words (SH-01, SH-02)

- [x] Brand the shell: logo, favicon, title, tokens, kit (no skill)
- [x] Reshape router: public site shell with designer header/footer (no skill)
- [x] Read home page text at runtime from records (blocks-data-gateway-crud)
- [x] Home page shows starting words when no records (blocks-data-gateway-crud)
- [x] Read and list products by position at runtime (blocks-data-gateway-crud)
- [x] Products page shows starting products when none saved (blocks-data-gateway-crud)
- [x] Product page shows name in place of a missing photo (blocks-data-gateway-crud)
- [x] Add all visitor words as translation keys in app-2590e54d module (blocks-localization-configuration)
- [x] Push English dictionary and load it in the app (blocks-localization-implementation)
- [x] Check and build app (no skill)

## T02 Editors sign in at /editor (ED-01)

- [x] Guard /editor and children with hosted sign-in and Editor role (blocks-iam-access-control)
- [x] Editor list pages read content records (blocks-data-gateway-crud)
- [x] Product form adds, changes, removes products with photo upload (blocks-data-storage)
- [x] Home page text form saves headline, intro, button label (blocks-data-gateway-crud)
- [x] Seed starting content into empty kinds with one button (blocks-data-gateway-crud)
- [x] Invite people screen creates editor accounts (blocks-iam-users)
- [x] Check and build app (no skill)

## T03 Shoppers send an order request (OR-01)

- [x] Add Order request schema with public write, editor-only read (blocks-data-gateway-configuration)
- [x] Wire order request form with required-field errors (blocks-data-gateway-crud)
- [x] Show confirmation after a sent request (blocks-data-gateway-crud)
- [x] Check and build app (no skill)

## T04 The shop team reads and replies to requests (OR-02)

- [ ] Request list reads every request newest first (blocks-data-gateway-crud)
- [ ] Reply by email opens addressed to the shopper (blocks-data-gateway-crud)
- [ ] Mark a request replied and filter waiting ones (blocks-data-gateway-crud)
- [ ] Check and build app (no skill)

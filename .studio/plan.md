# Plan 1 · First version

**How to build it**
What kind of thing this is: Content pages, Records app.
The shop is a set of pages anyone can open: the home page, the products list and one page per product. The products, the home page text and the order requests are kept as published content the shop team edits; the visitor pages read from them, so a change in the editors' area shows on the shop straight away. An order request is saved when a shopper sends the form, and the shop team reads it and sends a reply email from the editors' area at /editor. Only invited editors sign in there on the hosted sign-in page; visitors never sign in and never see the editors' area.
No library beyond the starter's.
Not this way: A basket and checkout with payments: the shop takes order requests and answers them by email, so no payment provider is involved.
Not this way: Products written into the pages by hand: the shop team would need a rebuild for every new item, so they are kept as content the team edits.
Prove by running (reading the code is not enough for these):
- SH-02 AC1: Save three products with positions 1, 2 and 3, open /products in a browser and confirm they appear in that order with name and price.
- OR-01 AC1: Fill the order form on a product page and send it, then open /editor signed in as an editor and confirm the request is listed with its quantity.
- ED-01 AC1: Open /editor signed out and confirm the sign-in page shows instead of any shop content.
Answer each of these with a `check_verified` line that says `by: ran` and what you saw; without that, the check is recorded as claimed, not held.
Risks:
- Invitations and reply emails need the project's email set up once before any editor can be added.
- A shopper types a wrong email address and the reply never reaches them.
- Products with no photo look plainer than the rest of the shop.

**What this plan does**
- Adds SH-01 See the shop's home page
- Adds SH-02 Browse the products
- Adds OR-01 Request an order from a product page
- Adds OR-02 Read and reply to order requests
- Adds ED-01 Edit the site's content

**Built with (Blocks)**: what the plan says each feature uses and why. `.studio/blocks-usage.md` starts from these lines: keep each, and add what a feature needs that they miss.
- SH-01 See the shop's home page
  - public records: Shows the home page text to every visitor.
  - records: Keeps the headline, intro and button label the shop team edits.
- SH-02 Browse the products
  - public records: Shows the products to every visitor.
  - records: Keeps each product's name, description, price, photo and position.
  - files: Stores each product's photo.
- OR-01 Request an order from a product page
  - records: Keeps each order request with the shopper's name, email, phone and quantity.
- OR-02 Read and reply to order requests
  - records: Keeps each order request and whether it has been replied to.
  - email: Sends the shop team's reply to the shopper.
- ED-01 Edit the site's content
  - sign-in: Editors sign in at the hosted sign-in page before reaching /editor.
  - roles: Only editors reach /editor and its content.
  - invitations: The shop's owner adds team members, who set their password from an emailed link. Needs from the owner: The project's email set up, so invitations can be sent.
  - records: Keeps the products, the home page text and the order requests the editors work with.
  - files: Holds the photos editors upload for products.

**Only the owner can supply**: build the rest, and name what is still missing in your summary.
- ED-01 (invitations): The project's email set up, so invitations can be sent.

**Build steps**
- [ ] **T01 The shop's pages open with the designs' words: home, products and product pages** — Covers SH-01 (See the shop's home page), SH-02 (Browse the products). Done when SH-01 AC1 and SH-02 AC3 hold: a visitor sees the default home page text, can open /products and a product page shows a name when there is no photo.
- [ ] **T02 Editors sign in at /editor and keep the products and home page text current** — Covers ED-01 (Edit the site's content). Done when ED-01 AC1–AC3 hold: an invited editor signs in and edits, an unsigned visitor only sees the sign-in page.
- [ ] **T03 Shoppers send an order request from a product page** — Covers OR-01 (Request an order from a product page). Done when OR-01 AC1–AC3 hold: a sent request shows the confirmation and lands in the editors' area; empty fields are refused with the exact words.
- [ ] **T04 The shop team reads each order request and replies by email** — Covers OR-02 (Read and reply to order requests). Done when OR-02 AC1–AC3 hold: the Request list shows the shopper's details, Reply by email opens addressed, and a request can be marked Replied.

This run builds T01, T02, T03, T04, one step at a time: Studio gives you each step when the one before it is done.

# Blocks work for this plan

Starting from the plan's "Built with (Blocks)" lines, per feature this run builds.

## SH-01 See the shop's home page
- **Blocks work**: HomePageText record type (headline, intro, buttonLabel); read Public so every visitor sees the published text; write/edit/delete Custom for the Editor role via a role policy. The home page reads it at runtime; when it has no records the app shows the design's starting words from `src/content/`.
- **The plan left out**: nothing beyond what it named.
- **Skills**: blocks-data-gateway-configuration (schema + access rules), blocks-data-gateway-crud (runtime read), blocks-localization-configuration + blocks-localization-implementation (all words as translation keys).

## SH-02 Browse the products
- **Blocks work**: Product record type (name, description, price, photo file id, position); read Public; write/edit/delete Custom for the Editor role. Shop record type for the single currency setting (read Public, edited by the Editor role). Photo is a Blocks Storage file id field, read and shown through the storage SDK. Product page reads by id; product with no photo shows its name in place of the image. Products listed in ascending position. Starting words for products come from `src/content/` while there are no records.
- **The plan left out**: the Shop currency record (the feature says the price shows in "the currency the shop sets"), and Blocks Storage for the photo.
- **Skills**: blocks-data-gateway-configuration, blocks-data-gateway-crud, blocks-data-storage.

## OR-01 Request an order from a product page
- **Blocks work**: OrderRequest record type (product, shopper name, email, phone, quantity, sentAt, replied). Write Public so a signed-out visitor may create; read/edit/delete Custom for the Editor role only (never User), so visitors never read other people's requests. Quantity a whole number 1-99; sentAt set to the current time. The form validates required fields before sending.
- **The plan left out**: nothing beyond what it named.
- **Skills**: blocks-data-gateway-configuration, blocks-data-gateway-crud.

## OR-02 Read and reply to order requests
- **Blocks work**: OrderRequest read/edit for the Editor role; the Request list reads newest first; marking replied edits the record. "Reply by email" opens the shop team's own mail client addressed to the shopper with the product name in the subject (a `mailto:` link), so the reply is sent by the team from their own mailbox; no mailbox is configured on the project. This keeps the reply real without a server.
- **The plan left out**: the plan says "email: sends the shop team's reply to the shopper". The project has no mail account configured and the app cannot send mail as the shop's own address, so the reply opens the team's mail client pre-addressed (the message is written and sent by the team). Starting requests are not shipped as records.
- **Skills**: blocks-data-gateway-configuration, blocks-data-gateway-crud.

## ED-01 Edit the site's content
- **Blocks work**: hosted sign-in (the scaffold's OIDC login) guards `/editor` and everything under it; the Editor role (reused by name, created because the project had none) gates the area and the records. Products, Home page text and Order requests are edited in plain lists and forms; product photos uploaded through Blocks Storage. Inviting editors uses IAM users (an account an admin creates, activated by an emailed link). A signed-in person without the Editor role sees a plain "This area is for the site's editors" page. Editors with no records are offered the starting content as their first entries (one button saves them).
- **The plan left out**: the project's mail must be set up for invitation emails; without it the invitation cannot be delivered. Reported in the summary.
- **Skills**: blocks-iam-sso-oidc-implementation (only if login misbehaves; otherwise the scaffold's flow), blocks-iam-access-control (Editor role + permissions), blocks-iam-users (invitations), blocks-data-gateway-configuration, blocks-data-gateway-crud, blocks-data-storage, blocks-mail (mail configuration check only).

# Laboratory Heating Equipment Catalogue

A responsive, static product-catalogue website for a laboratory electric-heating equipment business. It is built with plain HTML, CSS and JavaScript: no framework, database, paid plugin or build step is required.

## 1. Personalise the website

Before publishing, open `config.js` and update:

- `brandName`: your business or trading name.
- `whatsappNumber`: WhatsApp number in international format, digits only. For Egypt, use `20` followed by the number (for example, `201012345678` — replace this example with your real number).
- `phoneDisplay`: number as customers should see it.
- `email`: business email address.
- `address`: optional business address or city.

The WhatsApp form does not send anything to a server. It opens a WhatsApp chat with the customer's enquiry pre-filled; the customer reviews and sends it from WhatsApp. Until a real WhatsApp number is entered in `config.js`, the form will show a setup message instead of opening a chat.

## 2. Edit products

Open `app.js` and find the `products` array near the top. Each product contains:

- `name`: product name.
- `category`: `furnaces`, `heating` or `ovens` (used by the category filters).
- `categoryLabel`: short label shown on the card.
- `image`: path to the product image in `assets/`.
- `summary`: short catalogue description.
- `detail`: longer description in the product-details pop-up.

Replace the illustrative SVG images in `assets/` with your own product photographs when available. Keep the file paths in `app.js` up to date. Add verified model-specific specifications only after confirming them against the actual product datasheet.

## 3. Preview locally

The simplest option is to open `index.html` in a modern browser. For a local server, run one of the following commands in this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## 4. Publish free with Cloudflare Pages (Direct Upload)

1. Create or sign in to a Cloudflare account: https://dash.cloudflare.com/.
2. Open **Workers & Pages**.
3. Choose **Create application** / **Get started**, then choose the Pages **Direct Upload** or **Drag and drop** option (the dashboard wording may change).
4. Enter a project name, such as `your-lab-equipment`.
5. Upload `labheat-catalogue.zip` directly, or upload the contents of the `labheat-catalogue` folder. The ZIP is packaged with `index.html` at its top level.
6. Select **Deploy site**. Cloudflare will provide a public `*.pages.dev` address.

Cloudflare's current Direct Upload guide documents drag-and-drop deployment of a ZIP or folder and the resulting `PROJECT_NAME.pages.dev` address: https://developers.cloudflare.com/pages/get-started/direct-upload/.

**Important:** choose Direct Upload only if you are happy to upload each update manually. Cloudflare's documentation says a Direct Upload project cannot later be switched to Git integration; to use automatic Git deployments, create a separate Git-integrated project instead.

## 5. Before going live

- Replace the company name and configure the WhatsApp number and email.
- Replace the sample illustrations with real photographs of your products.
- Verify every product description, available model, specification, warranty statement and service claim.
- Add your privacy notice and any required business details.
- Test the contact form from a phone and desktop browser.

## Files

- `index.html` — page structure and content.
- `styles.css` — responsive visual design.
- `config.js` — business name and contact settings.
- `app.js` — product catalogue, filters, details modal and enquiry form.
- `assets/` — original SVG illustrations and favicon.

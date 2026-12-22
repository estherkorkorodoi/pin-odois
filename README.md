# PIN-ODOIS ENTERPRISE website

A fast, static website. There is nothing to install or build. Open `index.html` in a browser to see it.

## What is in the folder

| File | What it does |
|---|---|
| `index.html` | The page and its fixed text |
| `assets/js/config.js` | **The file you edit**: contacts, moulds, prices, photos, reviews |
| `assets/js/main.js` | Search, gallery, enquiry form, WhatsApp links |
| `assets/css/style.css` | Colours, type and layout |
| `assets/img/` | Photos and logo |
| `robots.txt`, `sitemap.xml` | For Google |

It uses plain CSS and JavaScript instead of Bootstrap or Tailwind, so pages open quickly on mobile data. Icons are built in.

## Change sizes and prices

Open `assets/js/config.js`. In `moulds`, fill in `sizes`, `quantity`, `price` and `duration`. In `prices`, fill in `price`. Leave a value as `""` and the site says "Contact us". To add a mould, copy one whole `{ ... }` block and change it.

## Change contact details

1. Change `whatsapp`, `phone`, `location`, `hours` and `social` at the top of `config.js`. Every button updates.
2. In `index.html`, search for the old numbers and change them too. Google reads those copies.

## Replace or add photos

Each photo has two files: `name.webp` (large, about 1200 pixels wide) and `name-s.webp` (480 pixels wide). Make them free at https://squoosh.app. To replace one, use the same two names. To add one, put both files in `assets/img/` and add a line to `works` in `config.js` with its width (`w`) and height (`h`).

The large photo at the top uses `hero.webp` and `hero-s.webp`. `share.jpg` (1200 x 630) shows when the link is shared.

## Show a service or a review

- A service with `confirmed: false` is hidden. Change it to `true` when you offer it.
- Reviews stay hidden until you add real ones to `reviews`.

## Put it online with GitHub Pages

1. On GitHub, make a new public repository, for example `pin-odois`.
2. Choose **Add file**, then **Upload files**. Drag in everything **inside** this folder, so `index.html` is at the top level. Commit.
3. Open **Settings**, then **Pages**. Under **Branch** choose `main` and `/ (root)`, then **Save**.
4. After a few minutes the site is at `https://YOUR-USERNAME.github.io/pin-odois/`.

## Connect your own domain

1. In **Settings**, then **Pages**, type your domain under **Custom domain** and save.
2. At the company where you bought the domain, add a `CNAME` record: name `www`, value `YOUR-USERNAME.github.io`. For the domain without `www`, add the `A` records listed at https://docs.github.com/pages (custom domains).
3. When GitHub accepts it, tick **Enforce HTTPS**.
4. Replace `YOUR-DOMAIN` in `index.html`, `robots.txt` and `sitemap.xml`, and remove the comment marks around those lines. In `index.html`, also put the full address in front of `assets/img/share.jpg` in the `og:image` line.
5. Add the site at https://search.google.com/search-console and submit `sitemap.xml`. A free Google Business Profile will also help people in Accra find you.

## Later

The enquiry form only prepares a WhatsApp message. It stores nothing on a server and takes no payments. `config.js` holds all the business data in one place, so a future system for stock, bookings or prices can supply the same data.

Photos: supplied by PIN-ODOIS ENTERPRISE.

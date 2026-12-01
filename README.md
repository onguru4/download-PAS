# Pick At Store – app download page

A single static page that sends customers to the iOS or Android app. The QR
code on the posters points here.

## Layout

    index.html          the page
    assets/             css, js, icons
    qr/                 print-ready QR code (SVG and PNG), made by the script
    scripts/make_qr.py  regenerates the QR for a given address
    .do/app.yaml        DigitalOcean App Platform spec

No build step and no dependencies. Open `index.html` in a browser to preview.

Live address: https://download-three-pi.vercel.app/

## Store links

Edit the two `href` values in `index.html` (App Store and Google Play).

## Address

The live address is written into the share-preview tags in `index.html` (`canonical`, `og:url`,
`og:image`). If the address ever changes, update those and regenerate the QR code.

## Store badges

The official App Store and Google Play badges are in `assets/badges/`. Apple and Google
require these to be used unmodified and at a matching height; see their marketing guidelines.

## Font

Manrope (SIL Open Font License), self-hosted in `assets/fonts/`.

## QR code

    pip install segno
    python3 scripts/make_qr.py https://your-domain.example/

The code is static (the address is part of the pattern), so it never expires.
It only stops working if the address it points to stops working, so keep the
domain renewed. Print the SVG for posters. Use black on white, leave the white
border around it, and keep it at least 2.5 cm wide.

## Deploy (DigitalOcean App Platform)

1. In DigitalOcean: Create > App Platform > GitHub > `onguru4/download-pas`, branch `main`.
2. Choose "Static Site" (free tier). No build or run command is needed.
3. Deploy. The live address looks like `https://download-pas-xxxxx.ondigitalocean.app`.
4. Run `python3 scripts/make_qr.py <that address>` and commit the files in `qr/`.

Every push to `main` redeploys automatically. A custom domain can be added later
under Settings > Domains; the original address keeps working, so printed
posters stay valid.

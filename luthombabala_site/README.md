# Luthombabala — Artist Website

A static website (HTML + CSS + JavaScript, no build tools) with a dark, classical, gallery-focused design.

## Pages
Home · Biography · Critics · Exhibitions · Gallery · Press · News · Contacts

## How to edit
**Everything** (text, artworks, exhibitions, links) is in one file:

    assets/js/content.js

1. Save the artwork photos (from Instagram/Facebook, or better, the original high-res files) into `images/`.
2. In `content.js`, set `image: "images/your-file.jpg"` for each artwork.
   Any empty image shows a framed placeholder.
3. Replace the placeholder biography, exhibitions, press, news and contact details.
4. Check the Facebook URL in `social.facebook`.

## Preview on your laptop
Just double-click `index.html`, or run a local server:

    python3 -m http.server 8000     # then open http://localhost:8000

## Publish for free
- **Netlify Drop**: drag this folder onto https://app.netlify.com/drop
- **GitHub Pages**: push to a GitHub repo → Settings → Pages → deploy from `main`
- **Vercel / Cloudflare Pages**: import the repo, no build command needed

## Colors & fonts
Edit the variables at the top of `assets/css/style.css` (`--gold`, `--bg`, fonts).

> Make sure you have the artist's permission to use their artwork and photos.

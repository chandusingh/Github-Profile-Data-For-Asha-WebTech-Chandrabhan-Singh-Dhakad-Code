# ashawebtechitsolutions.in

Company and founder index site for Asha WebTech IT Solutions Pvt Ltd and Chandrabhan Singh Dhakad.
React (CRA + craco + Tailwind), in `frontend/`.

## Develop

```bash
cd frontend
yarn install
yarn start
```

## Production zip

Every push to `main` runs `.github/workflows/build-production-zip.yml`.
Open the run under the repo's **Actions** tab and download **ashawebtechitsolutions-in-production** from *Artifacts*.
Unzip it and upload the contents to `public_html` on Hostinger. You can also run it by hand with **Run workflow**.

`yarn build` builds the app, then `scripts/seo-prerender.js` writes the page text and links into `build/index.html` for search engines.

## Editing content

- Websites, services, apps, contact: `frontend/src/data/content.js`
- Clients / projects / years / rating: `frontend/src/data/stats.js`
  (clients and projects +1 every week, years +1 every 4 December, rating fixed)
- Website screenshots: `frontend/public/shots/<domain>.jpg` (`python scripts/shots.py` fetches missing ones)

## GitHub profile READMEs

The profile README files live in `readmes/`. They are no longer shown on the website.

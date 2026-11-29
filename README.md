# kiwitool-proxy

web proxy for [kiwitool](https://kiwitool.vercel.app), built on [Scramjet](https://github.com/MercuryWorkshop/scramjet) (AGPL-3.0). the page registers a service worker that rewrites requests in the browser and tunnels them through this server over wisp.

`/?url=https://example.com` opens that site. with no `url`, the page shows an address box.

## deploy on render

new → web service → this repo → runtime: node, instance type: free.

- build command: `npm install`
- start command: `npm start`

no environment variables needed; the port comes from render's `PORT`.

deploy this in a **separate render account** from `kiwitool-server`. render suspends all free services for the rest of the month once the account's bandwidth runs out, and a proxy uses far more of it than the downloader does.

## updating

scramjet is pinned in `package.json`. bump the versions there to update.

# SSL Route – phone app

Installable app (Add to Home screen) for SSL's Route app. Live address once GitHub Pages is on: https://sslinks.github.io/ROUTE/

- This repository holds ONLY the screens (index.html), the icons, the install file and the offline worker.
- The server (Google Apps Script project "SSL Route & Dispatch") is NOT here. Never put server code, PINs or keys in this repository.
- index.html is built from the Apps Script Index.html by build.py (same screens; adds the install file and the offline worker).
- After changing index.html, bump CACHE in sw.js (ssl-route-v1 → v2 …) so phones pick up the new version after the app is closed and reopened.
- Offline: the app opens without network, keeps the login on the phone and shows the last loaded screens with a "No network" strip.
  Changes (approve, bill, assign) need the internet.

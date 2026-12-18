# DeviceScope

A mobile-first, privacy-friendly device insights and diagnostics web app, designed initially for iPhone users.

## Features
- Device/browser overview: platform, browser, screen, viewport and pixel ratio.
- Battery journal: manually record battery percentage and battery-health readings.
- Storage notes: manually track total and used iPhone storage.
- Sensor Lab: test motion and orientation where supported (HTTPS and permission may be required).
- Network status: online/offline state and connection hints when exposed by the browser.
- Screen tests: color fields and a touch interaction counter.
- Installable PWA with a basic offline cache.

## Important iOS limitations
Safari does not expose iPhone battery health or total device storage through standard web APIs. Those readings are entered manually. Browser storage quota is not total iPhone storage, and network connection hints are not a reliable speed test.

## Run locally
Serve this directory using a local HTTP server and open it in a browser. Sensor permissions and PWA installation require HTTPS in deployed environments.

## Deploy with GitHub Pages
1. Open **Settings → Pages**.
2. Choose **Deploy from a branch**.
3. Select **main** and **/(root)**, then save.
4. Open the URL shown by GitHub Pages after deployment completes.

## Privacy
All journal data is stored in this browser's local storage. It is not uploaded to a server. Clearing browser data may erase it.

## License
MIT — see [LICENSE](LICENSE).

# Tract Map: encrypted viewer

Everything in this folder can go in a public GitHub Pages repo. The map tiles (`t/`) and
the tract list (`data.bin`) are AES-256-GCM encrypted. Without the password they are noise.

## Publish
1. Create a new repo (e.g. `tractmap`) and copy in **everything in this folder**.
   Do **not** add the original scans or the mosaic TIFF to the repo; those are unencrypted.
2. Settings → Pages → Deploy from branch → `main` / root.
3. Open `https://<user>.github.io/tractmap/`, enter the password.
   Tick "Remember on this device" on your phone and tablet, then "Add to Home screen"
   to install it as an app (works offline for the parts of the map you've viewed).

## Change the password
Settings tab → Change password → **Download new key.json** → replace `key.json` in the repo.
Only the key file changes, not the 1,200+ map tiles.
Note: an old `key.json` stays in git history, and the old password still opens it.
Change the password **before** the first push if that matters to you, or start a fresh repo.

## Files
- `index.html`: the viewer (search, grid, bookmarks, pin correction)
- `key.json`: the data key, wrapped with your password (PBKDF2-SHA256, 310,000 rounds)
- `data.bin`: tract records, encrypted
- `t/z/x_y.bin`: map tiles, encrypted, 512 px JPEG
- `lib/`: Leaflet 1.9.4 · `sw.js`, `manifest.json`, icons: PWA

## Bookmarks and corrected pins
These are kept in the browser on each device. Use Settings → Export to back them up, or Import
to copy them to another device. Send me the export file and I'll merge the corrected pin
positions into the master list for the next build.

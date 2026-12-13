# andrewdrayton.com

Static site, no build step. All copy is in `index.html`. Numbers animate from the `data-count` attributes.

## Add the reel
Open `main.js` and set `REEL` at the top: `type` ("youtube", "vimeo" or "file") and `id` (the video ID, or a path such as `assets/reel.mp4`). Optional `poster` image. The reel section appears under the hero as soon as it is set. Until then nothing shows.

## Host free on GitHub Pages
1. Create a public GitHub repo and upload everything in this folder.
2. Repo Settings > Pages > deploy from branch `main`, folder `/ (root)`.
3. Under Custom domain enter `andrewdrayton.com`, save, then tick Enforce HTTPS once it unlocks.

## GoDaddy DNS (Domain > DNS)
Remove any A record for `@` that points to GoDaddy parking, then add:

| Type  | Name | Value |
|-------|------|-------|
| A     | @    | 185.199.108.153 |
| A     | @    | 185.199.109.153 |
| A     | @    | 185.199.110.153 |
| A     | @    | 185.199.111.153 |
| CNAME | www  | YOUR-GITHUB-USERNAME.github.io |

DNS can take minutes to hours. HTTPS is issued automatically afterward.

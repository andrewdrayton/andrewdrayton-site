# Handoff: deploy andrewdrayton.com

For Claude Code, run from the root of this folder. Read this whole file before acting.

## What this is
A one-page static portfolio (index.html, styles.css, main.js, CNAME). No build step. Goal: live at https://andrewdrayton.com, hosted free on GitHub Pages, domain registered at GoDaddy.

## Rules for anything written to the site
- No em dashes anywhere. No first person. Do not use the word "Web3" or "NFT" in visible copy. No Pharrell Williams name on the page.
- Every number on the page is confirmed by Andrew. Do not add, round up, or change any figure. If a number looks wrong, stop and ask.
- No placeholder or filler content. If an asset is missing, the element stays hidden.
- Never commit secrets, tokens, or the original 188MB source video.

## Decisions already made
- Host: GitHub Pages, public repo, branch main, root folder. Do not use Git LFS (Pages does not serve LFS files reliably).
- Domain: andrewdrayton.com stays at GoDaddy. Only DNS records change. Do not move nameservers.
- Video: the reel is the only video on the site. It is self-hosted as mp4, not YouTube, because the reel uses each song's own audio and automated copyright matching could mute or remove it.

## Needed from Andrew before starting
1. GitHub username (and run `gh auth login` himself if `gh auth status` fails).
2. Confirm the poster frame (default is the 7s Becky G frame).

## Steps

### 1. Reel files (already made, do not re-encode)
The reel was compressed from the 188MB original and saved in `C:\Users\Andre\Documents\Personal\Portfolio\Video\`:
- `reel-1080.mp4` (78MB, desktop), `reel-720.mp4` (25MB, phones), `reel-poster.jpg` (frame at 7s)
- Alternates: `poster-alt-title-card.jpg` (4s title card), `poster-alt-vogu.jpg` (112s)
Copy the first three into `assets/`. Keep the 188MB original `DraytonPortfolio.mov` out of the repo (it is over GitHub's 100MB limit). Add `source/`, `*.mov` to `.gitignore`. Ask Andrew if he prefers a different poster frame. Check `ls -lh assets`: each file must be under 95MB.

### 2. Reel wiring (already done in main.js)
`REEL` in main.js points to assets/reel-1080.mp4, assets/reel-720.mp4 (used when the window is 760px or narrower), and assets/reel-poster.jpg, with preload none. Confirm the three files exist at those paths. Change nothing else in the site code.

### 3. Local check
Serve with `python3 -m http.server 8080` and test at 1440, 820, and 390 widths. Confirm: no horizontal scroll, reel plays with sound after a tap, poster shows first, page loads fast. Run `grep -rnP "\x{2014}" --exclude-dir=.git .` and confirm no output.

### 4. Git and GitHub
```
git init -b main
printf "source/\n*.mov\n.DS_Store\n" > .gitignore
git add -A && git commit -m "Initial portfolio site"
gh repo create andrewdrayton-site --public --source=. --push
```
Confirm with Andrew before creating the repo, since it is public.
Enable Pages from main root:
```
gh api -X POST repos/OWNER/andrewdrayton-site/pages -f "source[branch]=main" -f "source[path]=/"
gh api -X PUT repos/OWNER/andrewdrayton-site/pages -f cname=andrewdrayton.com
```
(CNAME file is already in the repo.) Optional but recommended: verify the domain on the GitHub account (Settings > Pages > Add a domain) and add the TXT record it gives.

### 5. DNS at GoDaddy (confirm every change with Andrew first)
First list the existing records for andrewdrayton.com and show them to Andrew. Remove only the parked A record for @ and any conflicting www record. Then add:

| Type  | Name | Value |
|-------|------|-------|
| A     | @    | 185.199.108.153 |
| A     | @    | 185.199.109.153 |
| A     | @    | 185.199.110.153 |
| A     | @    | 185.199.111.153 |
| CNAME | www  | OWNER.github.io |

Leave MX, TXT, and any email records untouched. GoDaddy may restrict API access for DNS on small accounts. If the API is unavailable, give Andrew the exact table above and have him enter it in GoDaddy (Domain > DNS), or use the browser with his sign-in. Never ask for or store his GoDaddy password.

### 6. Verify and finish
- `dig +short andrewdrayton.com` shows the four GitHub IPs (can take minutes to hours).
- `curl -I https://OWNER.github.io/andrewdrayton-site/` returns 200 before the domain is live.
- When the certificate is ready: `gh api -X PUT repos/OWNER/andrewdrayton-site/pages -F https_enforced=true`. It can take up to 24 hours.
- Final check: https://andrewdrayton.com and https://www.andrewdrayton.com both load, www redirects to the bare domain, reel plays on a phone.

## Rollback
Site down or wrong: `gh api -X DELETE repos/OWNER/andrewdrayton-site/pages` disables Pages. Restore the original GoDaddy records from the list captured in step 5.

## Updating the site later
Edit index.html, commit, push to main. Pages redeploys in about a minute.

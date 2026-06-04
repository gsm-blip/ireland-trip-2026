# How to Put Your Ireland App on GitHub Pages
## Final URL: https://gsm-blip.github.io/ireland-trip-2026/

---

## Step 1 — Go to your GitHub repo

Open this URL in a browser:
**https://github.com/gsm-blip/ireland-trip-2026**

If the repo doesn't exist yet:
1. Go to https://github.com/new
2. Repository name: `ireland-trip-2026`
3. Set to **Public** (required for free GitHub Pages)
4. Click **Create repository**

---

## Step 2 — Upload all the files

Once inside the repo, click **"uploading an existing file"** or **"Add file → Upload files"**.

Drag and drop ALL of these files at once:

```
index.html
manifest.json
sw.js
icon-192.png
icon-512.png
Dublin_Guide.html
Jun8_Dublin_to_Clifden.html
Jun9_Clifden_Inishbofin.html
Jun10_Clifden_Leenane.html
Jun11_Leenane_Westport.html
Jun12_Westport_Cong.html
EveningGuide_AllTowns.html
```

Scroll down, click **"Commit changes"** (green button).

---

## Step 3 — Turn on GitHub Pages

1. In the repo, click **Settings** (top menu)
2. In the left sidebar, click **Pages**
3. Under "Build and deployment → Source", select **Deploy from a branch**
4. Branch: **main** · Folder: **/ (root)**
5. Click **Save**

Wait about 1–2 minutes.

---

## Step 4 — Open your app

Go to:
**https://gsm-blip.github.io/ireland-trip-2026/**

You should see the home screen with all your guides listed.

> If you see a 404, wait another minute and refresh. GitHub Pages takes a moment to activate.

---

## Step 5 — Install on iPhone (Safari)

1. Open Safari on your iPhone
2. Go to **https://gsm-blip.github.io/ireland-trip-2026/**
3. Tap the **Share button** (square with arrow at bottom of screen)
4. Scroll down and tap **"Add to Home Screen"**
5. Name it **WAW 2026** → tap **Add**

You now have a green icon on your home screen. Tap it — it opens like an app, full screen, no browser bar.

---

## Step 6 — Cache everything for offline use

While you still have internet (at home, hotel, wherever):

1. Open the app from your home screen
2. Tap each guide to open it — just open and close each one
3. The service worker will cache everything in the background

After this, **all guides work completely offline** — in the middle of Connemara with no signal, everything is still there.

---

## If you update a file later

Just go back to the GitHub repo, click the file, click the pencil (edit) icon, paste the new content, commit. GitHub Pages updates within a minute. Next time you open the app with internet, it refreshes automatically.

---

## Quick reference

| Thing | Detail |
|-------|--------|
| App URL | https://gsm-blip.github.io/ireland-trip-2026/ |
| GitHub repo | https://github.com/gsm-blip/ireland-trip-2026 |
| Account | gsm-blip |
| Install via | Safari → Share → Add to Home Screen |
| Works offline | Yes — after opening each guide once |

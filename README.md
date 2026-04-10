# Kartel AI — Website

## Project structure

```
kartel-site/
├── index.html          ← Homepage (hero, pillars, how it works, stack, platform teaser, CTA)
├── platform.html       ← Platform detail page (CIP, IPO, GP with screenshots + feature modals)
├── images/             ← All platform screenshots (17 files)
│   ├── cip_dashboard.png
│   ├── cip_project.png
│   ├── cip_deliverables.png
│   ├── cip_brief.png
│   ├── cip_review.png
│   ├── ipo_client.png
│   ├── ipo_campaign.png
│   ├── ipo_deliverable.png
│   ├── ipo_user_profile.png
│   ├── ipo_users.png
│   ├── ipo_costs.png
│   ├── ipo_media.png
│   ├── gp_canvas.png
│   ├── gp_video.png
│   ├── gp_nodes.png
│   ├── gp_editor.png
│   └── gp_audio.png
├── package.json        ← Dev server config (optional)
└── README.md
```

---

## Running locally

### Option A — VS Code Live Server (recommended, zero setup)

1. Open the `kartel-site` folder in VS Code
2. Install the **Live Server** extension (ritwickdey.LiveServer) if you haven't already
3. Right-click `index.html` → **Open with Live Server**
4. Browser opens at `http://127.0.0.1:5500`

Both pages link to each other relatively — navigation will work automatically.

### Option B — Node.js dev server

Requires Node.js installed.

```bash
cd kartel-site
npm install
npm start
```

Opens at `http://localhost:3000`

### Option C — Python (no install needed)

```bash
cd kartel-site
python3 -m http.server 3000
```

Opens at `http://localhost:3000`

---

## Pages

| Page | URL | Description |
|------|-----|-------------|
| Homepage | `/` or `index.html` | Hero, three pillars, how it works, stack (expandable), platform teaser, CTA |
| Platform | `platform.html` | CIP, IPO, GP — device mockups, feature strips, click-to-expand modals |

---

## Fonts

Both pages load **DM Sans** and **DM Mono** from Google Fonts. Requires an internet connection.
For a fully offline build, download the fonts from [Google Fonts](https://fonts.google.com) and update the `<link>` tags to point to local files.

---

## Adding more screenshots

Drop new `.png` files into the `images/` folder.

To add a feature card to an existing strip, copy the pattern below into the relevant `<div class="feature-strip">` in `platform.html`:

```html
<div class="fcard" onclick="openFeature(this)"
     data-img="images/your-screenshot.png"
     data-title="Feature title"
     data-desc="Full description shown in the modal when clicked.">
  <div class="fcard-thumb"><img src="images/your-screenshot.png" alt="Description"></div>
  <div class="fcard-info">
    <div class="fcard-title">Short title</div>
    <div class="fcard-sub">Tag · Tag · Tag</div>
  </div>
</div>
```

Then add a matching entry to `featureMeta` in the JS at the bottom of `platform.html`:

```js
'images/your-screenshot.png': {
  platform: 'CIP — Creative Intelligence Platform',
  tags: ['Tag one', 'Tag two', 'Tag three'],
},
```

---

## Brand tokens

All colors are defined as CSS variables at the top of each file:

```css
--navy:      #0F1D3A   /* primary text, dark backgrounds */
--blue:      #1E4DB7   /* accent, CTAs, links */
--blue-pale: #E8EFF9   /* light blue fills */
--offwhite:  #F5F6FA   /* page background */
--border:    #E4E8F2   /* card borders */
--dim:       #8A96B0   /* secondary text */
--muted:     #C2C9D8   /* tertiary / hints */
```

---

## Deployment

The site is fully static — no build step required. Upload the entire `kartel-site/` folder to any static host:

- **Vercel**: `vercel deploy` from the project root
- **Netlify**: drag the folder into the Netlify dashboard
- **GitHub Pages**: push to a repo and enable Pages in settings
- **AWS S3**: upload folder contents to a public S3 bucket with static hosting enabled

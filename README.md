# H&M Electrical Services — Website

A static, dependency-free website for H&M Electrical Services. Built to deploy on Cloudflare Pages (or any static host) with zero monthly hosting costs.

## File structure

```
hm-electrical/
├── index.html          # Homepage
├── services.html       # Services detail page
├── contact.html        # Contact + form
├── README.md           # This file
└── assets/
    ├── style.css       # All site styles
    ├── site.js         # Menu, form, scroll reveals
    └── images/
        └── logo.jpg    # H&M logo (yellow bulb mark)
```

No build step. No frameworks. No dependencies installed locally. Just open `index.html` in a browser to preview.

## Tech notes

- **Fonts**: Cormorant Garamond (display serif) + Inter (body) from Google Fonts CDN.
- **Icons**: Tabler Icons webfont from jsdelivr CDN.
- **Map**: Google Maps embed iframe (free, no API key needed for embed mode).
- **Form**: Form posts to Formspree — see "Form setup" below to activate.
- **SEO**: LocalBusiness schema in `index.html` for Google rich results.

## Deploying to Cloudflare Pages

### One-time setup

1. **Register a domain.** Use Cloudflare Registrar (cheapest, no markup, ~$10/yr). At dash.cloudflare.com → Registrar → search e.g. `hmelectricalmi.com`.

2. **Create a free GitHub account** at github.com if you don't already have one.

3. **Push this folder to a new GitHub repo.** Two ways:
   - **Web upload**: github.com → New repository → name it `hm-electrical-site` → drag and drop all files from this folder into the upload area → commit.
   - **Command line** (if you have git installed):
     ```
     cd hm-electrical
     git init
     git add .
     git commit -m "Initial site"
     git branch -M main
     git remote add origin https://github.com/YOUR_USERNAME/hm-electrical-site.git
     git push -u origin main
     ```

4. **Connect Cloudflare Pages to the repo.** At dash.cloudflare.com → Workers & Pages → Create application → Pages → Connect to Git → authorize GitHub → pick `hm-electrical-site`.
   - Build command: **leave blank**
   - Build output directory: **leave blank** (or `/`)
   - Click "Save and Deploy"

5. **Point your domain at Pages.** Once deployed, you'll get a `*.pages.dev` URL. In the Pages project → Custom domains → Set up a custom domain → enter `hmelectricalmi.com` (or whatever you registered). Cloudflare wires up DNS automatically if the domain is registered with them.

### Future updates

Edit any file → commit/push to GitHub → Cloudflare Pages rebuilds and deploys automatically in ~30 seconds. No FTP, no manual uploads.

## Form setup (Formspree) — REQUIRED before forms work

There are **two** contact forms on the site: one on the homepage and one on `contact.html`. Both need to be wired up to Formspree before they can actually deliver emails. Until then, submissions go nowhere.

### Step-by-step

1. Go to **formspree.io** and sign up using **info.handmelectricalservices@gmail.com**. The free tier allows 50 submissions/month (plenty for a local service business).
2. After signing up, Formspree sends a verification email to that Gmail address — click the verification link.
3. Click **"+ New form"** in your Formspree dashboard.
4. Name it something like "H&M Website Inquiries". The destination email defaults to your Gmail address.
5. Formspree gives you a form endpoint that looks like `https://formspree.io/f/xyzabcde` (the `xyzabcde` part is your unique form ID).
6. **Replace `YOUR_FORM_ID` in TWO files:**
   - In `index.html`, find: `action="https://formspree.io/f/YOUR_FORM_ID"`
   - In `contact.html`, find: `action="https://formspree.io/f/YOUR_FORM_ID"`
   - In both, replace `YOUR_FORM_ID` with the ID Formspree gave you.
7. Commit and push (or re-upload to GitHub). Cloudflare Pages will redeploy automatically.
8. **Test it**: visit the live site, submit a test inquiry, and confirm the email lands in info.handmelectricalservices@gmail.com. If it goes to spam the first time, mark it "Not spam" — Gmail learns quickly and future submissions land in the inbox.

### Notes about Gmail as destination

- Formspree delivers cleanly to Gmail addresses; no special configuration is needed.
- The "from" address on inquiry emails will be Formspree's domain (so they pass DKIM/SPF), but the body will contain the submitter's email so you can reply directly.
- If you ever want inquiries also forwarded to a second address (e.g., a personal account), Formspree supports adding multiple notification recipients in the form settings.

### Alternative: Cloudflare Pages built-in forms

Cloudflare Pages has a native form-handling feature (Pages Functions) if you'd rather not use a third party. It's slightly more technical to set up but has no per-month submission limit. Happy to wire this up instead if you prefer — just ask.

## Customization quick guide

### Swap the logo
Replace `assets/images/logo.jpg` with a new file (keep the same filename, or update the references in all three HTML files).

### Change the accent color
In `assets/style.css`, edit these CSS variables at the top:
```css
--accent: #ffd60a;        /* Bright yellow */
--accent-dim: #c9a808;    /* Darker shade */
--accent-glow: rgba(255, 214, 10, 0.15);  /* Glow effect */
```

### Update reviews
In `index.html`, find the `<!-- REVIEWS -->` section. Each review is a `.review-card` div. Change the text, author name, and city. Add or remove cards as needed.

### Update gallery photos
The placeholder photos are pulled from Unsplash. To use real job photos:
1. Drop your photos in `assets/images/` (e.g. `panel-01.jpg`, `ev-charger-01.jpg`).
2. In `assets/style.css`, find `.gallery-item:nth-child(1)` through `(5)` and replace each `background-image: url(...)` with the new path: `background-image: url('assets/images/panel-01.jpg');`

### Update phone number
Search and replace `269-720-1018` across all files. Also update the `tel:2697201018` links.

### Add a service-area landing page
Copy `services.html`, rename to e.g. `electrician-kalamazoo.html`. Update the title, headings, and lean the copy toward that specific city. Add internal links to it from the footer. Strong for local SEO.

## What's NOT included yet

These were intentionally deferred for v1 but easy to add later:
- City-specific landing pages (Kalamazoo, Portage, etc.) — high SEO value, takes ~1 hour
- Photo lightbox/gallery viewer
- Blog or "Recent projects" CMS
- Booking calendar integration

## Hosting cost summary

- Domain registration: ~$10/year (Cloudflare Registrar)
- Cloudflare Pages hosting: $0
- Formspree form handling: $0 (free tier, 50 submissions/month)
- SSL certificate: $0 (included with Cloudflare)

**Total: ~$10/year, all-in.**

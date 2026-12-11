# Academic CV, Research Portfolio & Blog (Google Drive Integrated)

A fast, zero-dependency academic portfolio, CV, and research blog designed to showcase research files, built with responsive mobile and desktop viewports, interactive cyber telemetry, and ready to host for free on **GitHub Pages**.

---

## 📱 Mobile & Desktop Viewport Features

- **Adaptive Mobile Navigation Drawer**: Smooth slide-down menu with touch-friendly navigation and auto-close on selection or outside tap.
- **Responsive Layout Matrix**: Dynamic 2-column mobile button grid, clamped typography, and horizontal touch-scroll for filter pills and telemetry.
- **Interactive Cyber Creature Scout**: Animated ground runner patrol with speech bubbles and tap reaction.
- **Embedded Document Modal**: Instant in-browser PDF inspection for `cv.pdf` and Google Drive research documents.
- **Institutional Dark & Light Themes**: Instant high-contrast toggle with persistent local storage.

---

## 🚀 Quick Start (Preview Locally in 5 Seconds)

1. Open your File Explorer and navigate to this folder:  
   `C:\Users\Lenovo\.gemini\antigravity\scratch\research-portfolio`
2. **Double-click `index.html`**.  
   It will open immediately in your web browser (Chrome, Edge, Firefox). No software installation or command line required!

---

## 📁 Repository Files

| File | Description |
| :--- | :--- |
| `index.html` | Complete single-page portfolio, CV matrix, interactive console, and works showcase |
| `the-art-of-learning.html` | Protected view-only cognitive science guide: *"The Art of Learning"* (anti-copy & anti-download) |
| `fear-of-being-too-much.html` | Protected view-only psychology essay: *"The Fear of Being Too Much"* (anti-copy & anti-download) |
| `blog-post.html` | Research publication landing page for ESP32 firmware security with pending notice badge |
| `portfolio.js` | Externalized JavaScript for `index.html` (strict CSP compliant) |
| `blog-post.js` | Externalized JavaScript for `blog-post.html` |
| `protected-essay.js` | Shared view-only & anti-copy script for essays |
| `vercel.json` | HTTP security headers config (CSP, HSTS, XFO, CORP, COOP, COEP, Referrer-Policy) for Vercel |
| `_headers` | HTTP security headers config for Cloudflare Pages & Netlify |
| `profile.png` | Official high-resolution portrait photograph |
| `cv.pdf` | Verified Curriculum Vitae document |
| `creature.png` | Transparent sprite for interactive ground scout |
| `sorry-creature.png` | Transparent sprite for pending publication notice cards |
| `README.md` | Deployment guide and documentation |

---

## 🌐 How to Publish to GitHub Pages for Free (No Git Required)

1. Open [GitHub.com](https://github.com) and log into your account.
2. Click the **+** (plus icon) in the top right &rarr; **New repository**.
3. Name your repository:
   - **Option A (Main website):** `<your-username>.github.io`
   - **Option B (Subproject):** `research-portfolio`
4. Make sure it is set to **Public**, and check **Add a README file** (or leave unchecked if uploading this README). Click **Create repository**.
5. In your new repository on GitHub:
   - Click **Add file** &rarr; **Upload files**.
   - Drag and drop `index.html`, `the-art-of-learning.html`, `fear-of-being-too-much.html`, `blog-post.html`, `portfolio.js`, `blog-post.js`, `protected-essay.js`, `vercel.json`, `_headers`, `profile.png`, `cv.pdf`, `creature.png`, `sorry-creature.png`, and `README.md` into the browser window.
   - Click **Commit changes**.
6. Go to **Settings** (tab at the top of your repository) &rarr; **Pages** (on the left sidebar):
   - Under *Build and deployment* &rarr; *Branch*, select `main` (or `master`) and folder `/ (root)`.
   - Click **Save**.
7. In about 1 minute, your website will be live at:
   `https://<your-username>.github.io` (or `https://<your-username>.github.io/research-portfolio`)

---

## 🛡️ Security Headers & MDN HTTP Observatory (A / A+ Grade)

GitHub Pages alone does not allow custom HTTP response headers (`X-Frame-Options`, `X-Content-Type-Options`, HTTP `Content-Security-Policy`, `Referrer-Policy`, `COOP`, `COEP`, `CORP`). To pass **all** MDN HTTP Observatory checks:
- **Recommended**: Import your GitHub repository into **Vercel** (uses `vercel.json`) or **Cloudflare Pages / Netlify** (uses `_headers`) for free &mdash; all security headers apply automatically on deploy.
- **Alternative**: Keep GitHub Pages and proxy your custom domain through **Cloudflare (Free)** using HTTP Response Header Transform Rules.

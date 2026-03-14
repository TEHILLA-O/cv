# Deploy this portfolio to Hostinger

Your site is built as a **static export**: no Node.js server is needed. You upload the built files to Hostinger and the site runs from there.

---

## 1. Build the site on your computer

In the project folder run:

```bash
npm run build
```

When it finishes, a folder named **`out`** is created. That folder contains the whole site (HTML, CSS, JS, images).

---

## 2. Upload to Hostinger

### Option A: File Manager (easiest)

1. Log in to **Hostinger** (hPanel).
2. Open **Files** → **File Manager**.
3. Go to **`public_html`** (for your main domain) or the folder for the subdomain you want (e.g. `portfolio` or `cv`).
4. **Delete** any old files in that folder (or move them somewhere else) so the folder is empty.
5. **Upload** everything that is **inside** the `out` folder:
   - Do **not** upload the `out` folder itself.
   - Upload the **contents** of `out`: e.g. `index.html`, `_next/`, and any other files/folders.

So after upload, `public_html` (or your subdomain folder) should look like:

- `index.html`
- `_next/` (folder with JS, CSS, etc.)
- Any other files that were in `out` (e.g. `cv.pdf` if you put it in `public/`).

### Option B: FTP

1. In Hostinger, open **Files** → **FTP Accounts** and use the FTP details (host, username, password) in an FTP client (FileZilla, WinSCP, etc.).
2. Connect and go to `public_html` (or your subdomain folder).
3. Upload the **contents** of your local `out` folder into that folder (same as in Option A).

---

## 3. Make sure the CV downloads

- If your CV is at **`public/cv.pdf`** in the project, the build will put it in `out/cv.pdf`.
- After upload, the “Download CV” link should point to `https://yourdomain.com/cv.pdf`. If you use a subdomain (e.g. `cv.yourdomain.com`), the link will be `https://cv.yourdomain.com/cv.pdf`.

---

## 4. Optional: use a subdomain

If you want the portfolio on e.g. **`cv.yourdomain.com`** or **`portfolio.yourdomain.com`**:

1. In Hostinger: **Domains** → your domain → **Subdomains** → create e.g. `cv` or `portfolio`.
2. In **File Manager**, open the folder for that subdomain (often `public_html/cv` or similar).
3. Upload the **contents** of `out` into that folder (same as step 2 above).

---

## 5. Troubleshooting

| Issue | What to do |
|-------|------------|
| Blank page | Make sure you uploaded the **contents** of `out`, not the `out` folder itself. `index.html` must be in the root of `public_html` (or the subdomain folder). |
| 404 on refresh | On Hostinger shared hosting, add a file named **`.htaccess`** in the same folder as `index.html` with: `DirectoryIndex index.html` and, if needed, a redirect rule so all requests go to `index.html` (your host’s docs or support can help). |
| CV doesn’t download | Confirm `cv.pdf` is in `public/` before `npm run build`, then check that `out/cv.pdf` exists and that you uploaded it. |
| Styles/scripts missing | Ensure the whole **`_next`** folder (and everything else from `out`) was uploaded and paths were not changed. |

---

## Quick checklist

- [ ] Run `npm run build` and see the `out` folder.
- [ ] Empty the target folder on Hostinger (e.g. `public_html` or subdomain folder).
- [ ] Upload **contents** of `out` (including `index.html` and `_next/`).
- [ ] Open `https://yourdomain.com` (or your subdomain) and test the site and “Download CV”.

You’re done. The portfolio is now hosted on Hostinger.

# MapleStack (`maplestack.ca`) — GitHub Pages Storefront Replica

Clean, modular, zero-dependency static storefront for **MapleStack** (Toronto, Canada), built to host for **$0/month on GitHub Pages** while **Payhip Free + Stripe Canada** handles checkout, Canadian GST/HST, and instant digital delivery.

---

## 1. Push This Repo to GitHub (3 Commands)

1. Go to [github.com/new](https://github.com/new) and create a new **empty** repository named `maplestack-web` (do **not** add a README or .gitignore).
2. Open PowerShell inside `MapleStack-Web` and run:

```powershell
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/maplestack-web.git
git branch -M main
git push -u origin main
```

3. Enable **GitHub Pages**:
   - In your GitHub repo, go to **Settings → Pages**.
   - Under **Build and deployment → Source**, select **GitHub Actions**.
   - Within ~60 seconds, your live replica site will deploy automatically to:
     `https://<YOUR_GITHUB_USERNAME>.github.io/maplestack-web/`

---

## 2. How to Edit Products & Connect Live Payhip Links

Everything is controlled from **one file**: `js/products.js`.
- Upload your ZIP bundles from `MapleStack/04_Upload_Ready_Payhip_and_Etsy/ZIP_Bundles/` to **Payhip Free**.
- Copy each Payhip product URL (e.g., `https://payhip.com/b/AbCdE`) and paste it into `js/products.js`.
- Commit & push to `main` — GitHub Actions redeploys automatically!

---

## 3. Connect Your Custom Domain (`maplestack.ca`) Later

1. Rename `CNAME.example` to `CNAME` (containing `maplestack.ca`).
2. Point your `maplestack.ca` DNS `A` records to GitHub Pages (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and enable **Enforce HTTPS** in GitHub Pages settings.

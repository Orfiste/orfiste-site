# orfiste-site

Zero-dependency bilingual (EN/PT) static portfolio site for **Enoque Caide | Orfiste** (`https://orfiste.com`), designed for direct deployment on **Cloudflare Pages**.

## Local Preview

```bash
python3 -m http.server 8080
```

## Cloudflare Pages Deployment

- **Framework preset:** None
- **Build command:** *(empty)*
- **Build output directory:** `/`
- **Custom domains:** `orfiste.com` and `www.orfiste.com`

## Updating the LinkedIn Link

Once the LinkedIn profile is created, replace the `div[data-linkedin-slot]` block in `index.html` with an anchor tag pointing to your LinkedIn URL.

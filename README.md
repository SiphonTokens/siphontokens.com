# SiphonTokens website

> Learn how to turn your AI tokens into money and wealth.

A plain HTML/CSS/JS site with no build step. It runs on GitHub Pages as is.

```
index.html      Home
videos.html     Video library (filter + search, plays videos in a pop-up)
store.html      Your software + affiliate tools
about.html      About + contact
404.html        "Page not found" page
js/data.js      ← ALL your videos and products live here
js/main.js      Site behaviour (no need to touch)
css/style.css   Styles
assets/         Logo, favicon, social share image
CNAME           Tells GitHub Pages to use siphontokens.com
```

---

## Videos: automatic

Just upload to YouTube. Every 6 hours, a GitHub Action (`.github/workflows/update-videos.yml`)
checks the SiphonTokens channel and adds new uploads to the site (`js/videos-auto.js`).
The title, thumbnail, date and first paragraph of the description come from YouTube. Shorts are skipped.

- **Don't want to wait?** On GitHub: **Actions → Update videos from YouTube → Run workflow**.
- **Change how a video shows** (its category/filter button, level, length, title, or hide it):
  add an entry with the video's id to `VIDEOS` in `js/data.js`. Example:

  ```js
  { id: "dQw4w9WgXcQ", category: "Prompting", level: "Beginner", duration: "12:34" },
  { id: "abc123XYZ00", hide: true },
  ```
- **Show Shorts too:** set `includeShorts: true` in `js/data.js`.
- GitHub pauses scheduled jobs after 60 days with no activity in the repo. If new videos stop
  appearing after a long break, open **Actions → Update videos from YouTube → Enable workflow**.

## Adding a product

Add a block to `PRODUCTS` in `js/data.js`:

- `type: "software"` for something you made, or `type: "affiliate"` for someone else's tool.
- `link` is where the button goes: your Gumroad / Lemon Squeezy / Stripe Payment Link page, or your affiliate link. Leave it `""` and the button shows **Coming soon**.
- `featured: true` shows it on the home page (up to 3).

The products in there now are placeholders. Swap in your real names, prices and links.

> GitHub Pages can't take payments itself. Use a checkout link from Gumroad, Lemon Squeezy or
> Stripe Payment Links as the product's `link`. They handle payment and the download.

## YouTube channel link

Set `youtube` at the top of `js/data.js` if your handle isn't `@siphontokens`.

---

## Putting it on GitHub Pages with siphontokens.com

1. Create a new GitHub repo (for example `siphontokens.com`) and upload **everything in this folder**
   to the root of the repo (`index.html` must be at the top level, not inside a sub-folder).
2. In the repo go to **Settings → Pages**.
   - Source: **Deploy from a branch**
   - Branch: **main**, folder **/ (root)**, then Save.
3. Still in Settings → Pages, under **Custom domain** enter `siphontokens.com` and Save
   (the `CNAME` file already contains it).
4. At your domain registrar, open the DNS settings for siphontokens.com and add:

   | Type  | Name / Host | Value                     |
   |-------|-------------|---------------------------|
   | A     | @           | 185.199.108.153           |
   | A     | @           | 185.199.109.153           |
   | A     | @           | 185.199.110.153           |
   | A     | @           | 185.199.111.153           |
   | CNAME | www         | YOUR-GITHUB-USERNAME.github.io |

   Remove any old "parking" A records or URL redirects the registrar added.
5. DNS can take a few minutes to a few hours. Once GitHub shows the domain as verified,
   tick **Enforce HTTPS**.

## Previewing on your computer

Double-clicking `index.html` works. For the most accurate preview, run this inside the folder:

```
python -m http.server 8000
```

and open http://localhost:8000

## Google

The site is registered in Google Search Console (signed in as the SiphonTokens Google account).
`googleb15538b2a346f7a6.html` proves to Google you own the site. **Don't delete it.**
`sitemap.xml` lists the pages for Google. If you add a new page, add it there too.

# Jizong Peng

[Homepage](https://jizongfox.github.io/) · [Publications](https://jizongfox.github.io/publications/) · [Blog](https://jizongfox.github.io/blog/)

GitHub Pages publishes [docs/](docs/) from `master`. The site uses plain HTML, CSS and JavaScript. There is no build step.

## Editing the site

| What to change | Where to edit |
| --- | --- |
| Bio, contact links, hiring notice and selected papers | [docs/index.html](docs/index.html) |
| Full publication list | [docs/publications/index.html](docs/publications/index.html) |
| Research area names and order | [docs/publications/areas.js](docs/publications/areas.js) |
| Blog index and articles | [docs/blog/](docs/blog/) |
| Shared styles and publication layout | [style.css](docs/style.css) and [publications.css](docs/publications/publications.css) |
| Profile photo | [portrait.webp](docs/portrait.webp) |
| Browser and search icons | [favicon.png](docs/favicon.png) and [favicon.ico](docs/favicon.ico) |

### Add a paper

Copy a publication `<li>` into its year section. Set `data-areas` to one or more space-separated keys from [areas.js](docs/publications/areas.js), for example `data-areas="reconstruction geometry"`. Add each paper only once. For a new year, copy a year section and update its heading, IDs and `aria-labelledby`; the year filter is generated from the headings.

The filters match any selected year and any selected research area. An unfiltered row includes all its options.

### Add a blog post

Create `docs/blog/<slug>/index.html` and add a dated link to [the blog index](docs/blog/index.html). Keep any files used only by that article in its folder. Update the article’s canonical URL and `BlogPosting` metadata, then add its full URL to [the sitemap](docs/sitemap.xml).

## Local preview

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` and open [localhost:8000](http://127.0.0.1:8000/).

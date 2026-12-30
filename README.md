# Jizong Peng

[Homepage](https://jizongfox.github.io/) · [Publications by year](https://jizongfox.github.io/publications/) · [By research area](https://jizongfox.github.io/publications/?by=area) · [Blog](https://jizongfox.github.io/blog/)

GitHub Pages publishes [docs/](docs/) from `master`. The site uses plain HTML, CSS and JavaScript. There is no build step.

## Editing the site

| What to change | Where to edit |
| --- | --- |
| Bio, contact links, hiring notice and selected papers | [docs/index.html](docs/index.html) |
| Full publication list | [docs/publications/index.html](docs/publications/index.html) |
| Research area names and order | [docs/publications/areas.js](docs/publications/areas.js) |
| Blog index and articles | [docs/blog/](docs/blog/) |
| Shared styles and publication layout | [style.css](docs/style.css) and [publications.css](docs/publications/publications.css) |
| Profile photo and browser icon | [portrait.webp](docs/portrait.webp) |

### Add a paper

Copy a publication `<li>` into its year section. Set `data-areas` to one or more space-separated keys from [areas.js](docs/publications/areas.js), for example `data-areas="vision gaussian-splatting"`. The area view reuses that entry and takes its date from the year heading. For a new year, add a matching link to the year navigation.

### Add a blog post

Create `docs/blog/<slug>/index.html` and add a dated link to [the blog index](docs/blog/index.html). Keep any files used only by that article in its folder.

## Local preview

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` and open [localhost:8000](http://127.0.0.1:8000/).

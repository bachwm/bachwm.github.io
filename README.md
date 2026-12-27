# The website of Bach

This is https://bachwm.github.io, the page of [Bach](https://github.com/bachwm/bach).

It is one plain page without a build step: `index.html`, `style.css` and `site.js`, with the films in `films`. To look at it on your computer:

```bash
python3 -m http.server
```

Then open http://localhost:8000. GitHub Pages puts every push to `main` online, which can take up to ten minutes.

The line `robots` in `index.html` keeps search engines away. It goes when Bach is announced.

The font is Open Sans, under the SIL Open Font License (`fonts/LICENSE`).

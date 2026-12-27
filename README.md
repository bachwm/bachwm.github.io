# The website of Bach

This is https://bachwm.github.io, the site of [Bach](https://github.com/bachwm/bach).

It is plain HTML without a build step. `index.html` is the home page, each folder with an `index.html` is one more page, and all of them use `style.css`, `site.js` and the films in `films`. To look at it on your computer:

```bash
python3 -m http.server
```

Then open http://localhost:8000. GitHub Pages puts every push to `main` online, which can take up to ten minutes.

## Being found

- **A new page** needs a title and a description of its own, its address in `canonical` and `og:url`, a line in `sitemap.xml` and a link from the home page.
- **A changed page** gets a new date, on the page and in `sitemap.xml`.
- **`llms.txt`** says in a few lines what Bach is, for AI assistants. Correct it when a fact on the site changes.
- **After each push** `.github/workflows/indexnow.yml` tells Bing and others which pages there are. The key it uses is meant to be public and is the name of the `.txt` file beside this one.
- **Another address:** `git grep -l bachwm.github.io | xargs sed -i 's/bachwm\.github\.io/NEW.ADDRESS/g'`, then set the address in the repository's settings under Pages.

The font is Open Sans, under the SIL Open Font License (`fonts/LICENSE`).

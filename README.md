# The website of Bach

This is https://bachwm.org, the site of [Bach](https://github.com/bachwm/bach).

It is plain HTML without a build step. `index.html` is the home page, each folder with an `index.html` is one more page, and all of them use `style.css`, `site.js` and the films in `films`. To look at it on your computer:

```bash
python3 -m http.server
```

Then open http://localhost:8000. GitHub Pages puts every push to `main` online, which can take up to ten minutes.

## The install script

`install` is what `curl -L https://bachwm.org/install | bash` runs on Arch Linux. This is its only copy, and a push to `main` gives it to everybody, so try a change on a clean Arch first. It names the fingerprint of the key that signs Bach's packages and has to change when that key does. `shellcheck -S warning install` finds common mistakes.

## Being found

- **A new page** needs a title and a description of its own, its address in `canonical` and `og:url`, a line in `sitemap.xml` and a link from the home page.
- **A changed page** gets a new date, on the page and in `sitemap.xml`.
- **`llms.txt`** says in a few lines what Bach is, for AI assistants. Correct it when a fact on the site changes.
- **After each push** `.github/workflows/indexnow.yml` tells Bing and others which pages there are. The key it uses is meant to be public and is the name of the `.txt` file beside this one.
- **The address** bachwm.org is set in this repository's settings under Pages. The old one, bachwm.github.io, leads there.

## Counting visits

`count.js` is the script of [GoatCounter](https://www.goatcounter.com), unchanged, under the ISC license. It sends each visit and each click on a Copy button or on a link to Bach's repository to https://bachwm.goatcounter.com. It lies here so that no script from another place runs on a page with install commands.

To leave your own browser out, open https://bachwm.org/#toggle-goatcounter in it once.

The font is Open Sans, under the SIL Open Font License (`fonts/LICENSE`).

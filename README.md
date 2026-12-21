# commissions-portfolio

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

[Vue with Github Pages](https://dev.to/ishmam_abir/publish-a-vuejs-3vite-project-on-github-pages-2a0b)

### When building:
- `npm run build`
- [create a duplicate of the generated dist/index.html and rename as 404.html (still in the dist folder)](https://stackoverflow.com/questions/65501787/vue-router-github-pages-and-custom-domain-not-working-with-routed-links)
- Push to main branch
- `git subtree push --prefix dist origin gh-pages` to push to gh-pages production branch
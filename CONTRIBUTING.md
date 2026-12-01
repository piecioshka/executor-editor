# Contributing

## Requirements

Development needs the Node.js version from [`.nvmrc`](./.nvmrc) (the current
LTS, Node 24). Run `nvm use` in the project directory.

This requirement applies to building and testing the project only. The
published package is a browser bundle with no Node.js runtime code, so its
`engines.node` stays permissive.

```bash
nvm use
npm install
```

## Build

The sources are written in TypeScript and Sass.

```bash
npm run build      # dist/executor-editor.js, dist/*.css and dist/types
npm run watch      # rebuild on changes
npm run typecheck  # type-check without emitting
npm run lint
```

`npm pack` runs the build automatically (`prepack`). Only `dist/`, `README.md`
and `LICENSE` are published.

## Testing

End-to-end tests run in a real browser with [Playwright](https://playwright.dev/).

```bash
npx playwright install chromium
npm run e2e
```

`npm run e2e` builds the bundle, serves the project and drives the pages in
`e2e/fixtures/` in a headless browser. The tests cover initialization, the
`data-*` options, the toolbar interactions, code execution and console
capture.

# JSON Buddy

A free, lightweight JSON formatter, validator and minifier. The web app runs entirely in the browser: it has no backend, account system, analytics, or API calls.

## Features

- Format JSON with 2 spaces, 4 spaces, or tabs
- Minify valid JSON
- Validate JSON and show parsing errors
- Copy output or download it as a `.json` file
- Responsive layout for desktop and mobile
- Reusable JavaScript utility functions

## Run locally

No build step is required.

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

For a local development server, you can use VS Code Live Server or run:

```bash
npx serve .
```

## Run tests

Requires Node.js 18 or newer.

```bash
npm test
```

## Privacy

All parsing and formatting happen locally in your browser using native JavaScript JSON functions. The app does not upload the input to a server.

## Contributing

Issues and pull requests are welcome. Please include a short description of the problem and, where possible, a test for bug fixes.

## License

MIT. See [LICENSE](LICENSE).

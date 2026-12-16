# Afriza Bagus - profile landing page

A single-page profile landing page rebuilt from the design captured at
https://afriza.merotik.web.id : a full-screen mountain backdrop that drifts slowly,
a diagonal light overlay, the name and tagline centered on screen, six round
social icon buttons and a footer line.

## Build

```
npm install
npm run build
```

The static site is written to `dist/`.

## Run it

Serve the `dist/` folder with any static web server, for example:

```
npx serve dist
```

Opening `dist/index.html` straight from disk may not work because the page
loads its fonts and assets from relative paths.

## Notes

- Fonts: Source Sans Pro (300 and 900), self-hosted through
  `@fontsource/source-sans-pro`.
- Icons: Font Awesome 5 Free through `@fortawesome/fontawesome-free`.
- The mountain artwork is an original placeholder illustration
  (`src/assets/mountains.svg`); it is not the photo used by the original site.
- Layout switches at 1680 px, 1280 px, 736 px and 480 px, like the original.

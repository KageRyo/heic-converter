# heic-converter

Convert HEIC/HEIF photos to JPG or PNG in your browser.

<img src="docs/images/screenshot.png" alt="HEIC Converter after a finished batch: three converted JPG files with thumbnails, a Download link for each, and a Download All as ZIP button" width="600">

## Features

- Convert HEIC/HEIF images to JPG or PNG
- Batch conversion support
- Runs entirely in your browser, so images are not uploaded
- JPG quality control
- Can be hosted on GitHub Pages

## Privacy Note

This app performs all image conversion locally in your browser. Your images are never uploaded to a server.

## Tech Stack

- **Vite**: Build tool and dev server
- **React**: UI framework
- **TypeScript**: Static typing
- **heic-decode**: HEIC/HEIF decoder (WASM-based)
- **GitHub Actions**: Automated deployment

## Local Development

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Build

To build the project for production:

```bash
npm run build
```

The output will be in the `dist/` directory.

## GitHub Pages Deployment

The app is configured for GitHub Pages. 

1. Ensure the `base` in `vite.config.ts` matches your repository name (default is `/heic-converter/`).
2. Push your changes to the `main` branch.
3. GitHub Actions will automatically build and deploy the app.

## Known Limitations

- Large images may take time or use a lot of memory due to browser-side processing.
- Metadata such as EXIF/GPS may not be fully preserved.
- Browser performance may vary depending on the hardware and complexity of the image.
- HEIC decoding depends on the `heic-decode` library and WASM performance.

## License

MIT

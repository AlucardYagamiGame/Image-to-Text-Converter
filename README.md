# Image to Text Converter

A small Angular app that extracts text from images. Upload a picture, see a preview, get the text and copy it in one click.

![App screenshot](docs/screenshot.png)

**Live demo:** https://alucardyagamigame.github.io/Image-to-Text-Converter/

## Features

- Upload a JPEG or PNG image (up to 2 MB)
- Image preview before extracting
- Text recognition with the [API Ninjas Image to Text API](https://api-ninjas.com/api/imagetotext)
- Copy the result to the clipboard
- Clear the form and start again

## Tech stack

- Angular 22 (standalone components, signals)
- TypeScript
- SCSS
- GitHub Actions + GitHub Pages for deployment

## Getting started

1. Clone the repo and install dependencies:

   ```bash
   git clone https://github.com/AlucardYagamiGame/Image-to-Text-Converter.git
   cd Image-to-Text-Converter
   npm install
   ```

2. Get a free API key at [api-ninjas.com](https://api-ninjas.com/) and create the file `src/environments/environment.development.ts`:

   ```ts
   export const environment = {
     apiUrl: 'https://api.api-ninjas.com/v1/imagetotext',
     apiKey: 'YOUR_API_KEY',
   };
   ```

   This file is in `.gitignore`, so your key stays local.

3. Run the app:

   ```bash
   npm start
   ```

   It opens at `http://localhost:4200/`.

## Notes

- On the free API Ninjas plan an image must be under 200 KB. Bigger images are rejected by the API, even though the app allows up to 2 MB.
- Every push to `main` builds the app and deploys it to GitHub Pages automatically.

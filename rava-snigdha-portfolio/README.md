# Rava Snigdha Amulothu — Portfolio Website

A responsive, white-themed personal portfolio built with HTML, CSS and vanilla JavaScript.

## Project structure

```text
rava-snigdha-portfolio/
├── index.html
├── style.css
├── script.js
└── assets/
    └── future-interns-certificate.jpg   ← add your original certificate image here
```

## Add your certificate image

The certificate preview is intentionally waiting for your original image. Save the image you provide as:

`assets/future-interns-certificate.jpg`

Keep the original image unchanged. If your image is PNG instead, either convert it to JPG without altering its content, or update both certificate image paths in `index.html` to the exact PNG filename.

## Run locally

1. Extract the ZIP file.
2. Open the `rava-snigdha-portfolio` folder.
3. Double-click `index.html` to open it in your browser.

For a local development server (recommended):
- Open the folder in VS Code.
- Install the **Live Server** extension if it is not already installed.
- Right-click `index.html` and choose **Open with Live Server**.

The website uses Google Fonts and Font Awesome from CDNs, so an internet connection is needed for those external assets. The site itself is static and requires no build step or package installation.

## Publish with GitHub Pages

1. Create a new GitHub repository, for example `rava-snigdha-portfolio`.
2. Upload `index.html`, `style.css`, `script.js`, and the `assets` folder (including your certificate image) to the repository's root.
3. Open the repository on GitHub and go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait for GitHub Pages to finish deploying. Your site URL will appear in the Pages settings, usually:
   `https://YOUR-GITHUB-USERNAME.github.io/rava-snigdha-portfolio/`

Whenever you update and push the files to the selected branch, GitHub Pages will publish the changes.

## Before publishing

- Add your original certificate image at the path shown above.
- Test every external link and the email link.
- Check the mobile navigation and certificate preview on a phone-sized screen.
- Confirm the internship task short links still resolve to the intended destinations.

# Enemi website: GitHub Pages upload guide

Prepared December 17, 2026 from the approved gallery version (source commit 38e9a92e2e3ca917d99c7ad262b7e285a02e0954).

This package contains the complete website, six gallery photos, four directly hosted performance videos, artwork and the downloadable EPK. It requires no build command, package installation, API key or ChatGPT sign-in. Live videos play inside the page. You need an internet connection for Spotify/YouTube embeds and the video player library used outside Safari.

## Recommended setup: GitHub Desktop

1. Create a GitHub account at https://github.com if needed. Install GitHub Desktop from https://desktop.github.com and sign in.
2. Download and unzip this package. Open its enemi folder. Do not upload the ZIP itself or the large self-contained HTML review file shared earlier.
3. In GitHub Desktop, choose File > New Repository. Name it enemi. Choose a local folder outside this extracted package, such as Documents/GitHub, then create the repository. Do not select a license unless you want to license the site's code or assets.
4. In GitHub Desktop, choose Repository > Show in Finder (Show in Explorer on Windows). Copy the CONTENTS of the extracted enemi folder into this new repository folder. index.html must be directly inside the repository, next to styles.css, script.js and assets. Do not leave these files inside an extra enemi or dist subfolder. Include .nojekyll and .gitignore. On Mac, press Command+Shift+. in Finder to show hidden files before copying; on Windows enable View > Show > Hidden items. If asked about README.md, use the one from this package.
5. Return to GitHub Desktop. Enter a summary such as Add Enemi website, then click Commit to main. If your default branch has another name, use that branch consistently in the remaining steps.
6. Click Publish repository. For GitHub Free, uncheck Keep this code private so GitHub Pages is available. This makes the uploaded code, photos, EPK and video assets public. Click Publish Repository. If you are using a paid plan that supports Pages from private repositories, a private repository is also an option; the published website itself is still public.
7. Choose Repository > View on GitHub. In the repository, open Settings > Pages. Under Build and deployment, choose Deploy from a branch. Choose main and /(root), then Save.
8. Wait for publishing to finish. GitHub says this can take up to 10 minutes. Return to Settings > Pages and click Visit site. The address normally looks like https://YOUR-USERNAME.github.io/enemi/.

## Check after publication

- The hero, six gallery images and Backyard Sessions poster load.
- Photos enlarge when selected, and the gallery has no caption overlays.
- All four Live videos play inside the website with sound, seeking and fullscreen controls.
- Spotify links and the contact email open correctly; Download the EPK returns the PDF.
- Check the page on a phone as well as a computer. Reload after updates if the browser shows an older version.

The package's local paths and four video playlists were checked. Actual playback on your future GitHub Pages domain cannot be checked until it has been published.

## Included files

- index.html: page content and links
- styles.css: appearance and responsive layout
- script.js: menus, photo viewer, music embeds and live video playback
- assets/: images, artwork, EPK and all four video streams
- .nojekyll: serves the prepared static files without a Jekyll build
- .gitignore: excludes common operating-system files
- README.md: this guide

Keep the entire assets/videos directory. Each performance includes a playlist, initialization file and numbered video segments. Do not rename or omit them. No individual file exceeds GitHub's 25 MiB browser-upload limit, but this site has more than the 100 files allowed in one browser upload. GitHub Desktop avoids splitting it into multiple manual uploads.

The earlier Enemi_Website_Draft.html is a large self-contained review export with embedded videos. This package uses smaller separate media files instead, which are appropriate for uploading and streaming.

## Future changes

Edit index.html, styles.css or script.js in your local repository. In GitHub Desktop, commit the changes and click Push origin. GitHub Pages will republish. Keep a backup of original media files separately. The .gitignore file does not license or protect publicly uploaded media.

## Optional custom domain

You can use your own domain later. Buy the domain separately, then follow GitHub's custom-domain documentation and enter it in Settings > Pages > Custom domain. The default github.io address already works without buying a domain. No domain is configured in this package.

## Troubleshooting

- 404 page: confirm Pages is set to main and /(root), and index.html is at that location.
- Missing styles or pictures: confirm assets, styles.css and script.js were copied alongside index.html with their original names and capitalization.
- Video unavailable: confirm every file in assets/videos was uploaded, allow the player script from cdn.jsdelivr.net, then retry. A failed or interrupted upload can leave the page visible while a video segment is missing.
- Old version: check the Actions tab for the latest successful Pages deployment and refresh the browser.
- Do not add the ZIP itself to the repository. Do not use Git LFS for these Pages assets.

## Official instructions

- GitHub Desktop: https://docs.github.com/en/desktop/overview/creating-your-first-repository-using-github-desktop
- GitHub Pages publishing settings: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- Creating and viewing a Pages site: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- Browser file upload limits: https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
- Custom domain: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

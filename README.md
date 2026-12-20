# Textile Tools

Free, simple tools for textile engineers, built by Arif.

| Tool | Folder | Status |
|---|---|---|
| Yarn.count: yarn count converter, ply and TPI tools | `yarn-count/` | ready |
| GSM calculator | `gsm-calculator/` | planned |

`index.html` in this folder is the tools home page. Each tool lives in its own folder with its own `index.html`, and works without any build step.

## Publish on GitHub Pages
1. Upload everything in this folder to the repository root (`Textile-tools`).
2. Settings → Pages → deploy from the `main` branch, `/ (root)`.
3. After GitHub shows the site as published, open and check each address:
   - `https://arif-304.github.io/Textile-tools/` (tools home)
   - `https://arif-304.github.io/Textile-tools/yarn-count/`

## Add a new tool
Create a folder (for example `gsm-calculator/`), put the tool's `index.html` and files inside, then link it from the root `index.html`. Nothing else needs to be switched on.

## Address links
Each tool's own files use relative paths. The tool's `index.html` also has four absolute links (`canonical`, `og:url`, `og:image`, `twitter:image`); update them if the repository name or domain changes. The same goes for the `canonical`, `og:url`, `og:image` and `twitter:image` lines in the root `index.html`.

## Fonts and licences
Code: MIT License (`LICENSE`). Manrope and DM Sans (in `yarn-count/fonts/`) are under the SIL Open Font License; the licence texts are included.

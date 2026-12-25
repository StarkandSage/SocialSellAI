# Deploy from GitHub to Hostinger

## 1. Put the website files in the repository root

Extract this source package first. Upload the **contents** of the extracted `github-upload` folder to the top level of your GitHub repository. Do not upload the ZIP as a single file or put the project inside another folder.

The repository root should look like this:

```text
package.json
package-lock.json
index.html
vite.config.ts
src/
public/
socialsell-ai/
```

Do not upload `node_modules/`, `dist/`, `.env`, or `.env.production`. Hostinger builds the site from source.

## 2. Connect the repository in Hostinger

In hPanel, open the website’s Git deployment setup and connect the GitHub repository and branch you uploaded.

Use these build settings:

| Setting | Value |
| --- | --- |
| Root directory | `.` (repository root) |
| Node.js | `22` |
| Package manager | `npm` |
| Install command | `npm ci` (or Hostinger’s automatic npm install) |
| Build command | `npm run build` |
| Output directory | `dist` |

## 3. Configure the contact form

Add this build environment variable in Hostinger:

```text
VITE_FORMSPREE_FORM_ID=xeakvejy
```

The Formspree ID is public because the browser submits directly to Formspree. Don’t add account passwords or private API keys to GitHub.

## 4. Deploy and check the site

Deploy the selected branch. Then open the domain and check the home page, `/socialsell-ai`, images, navigation, and contact form. The included `public/.htaccess` is copied into `dist/` to support the clean SocialSell AI URL.

If the build says it cannot find source files, confirm that `src/` and `package.json` are at the repository root and that Hostinger’s root directory is `.`.

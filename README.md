# Article Builder Studio — Live Split Editor (GitHub Pages Edition)

A real-time, split-screen static web app for editing articles, saving/loading article drafts as JSON, and watching both the **live rendered page** and **generated HTML/CSS/JS source code** update on every keystroke.

## Features
- **Save & Load Drafts (`.json`):** Export your entire article state (`Save Draft (.json)`) at any time and reload it later (`Load Draft (.json)`) to continue editing.
- **Live Draft JSON Inspector:** View and copy the live JSON schema in the **Draft JSON** tab as you edit.
- **Split-Screen Live Sync:** Left editor pane updates the right preview pane immediately as you type or add/delete sections.
- **One-Click Exports:** Open in a new tab, download a standalone `index.html`, or download the full `PROJECT_N.zip` bundle.

## Deploying to GitHub Pages
1. Extract this ZIP archive and upload `index.html`, `dashboard.css`, and `dashboard.js` to the root of your GitHub repository.
2. Go to **Settings > Pages** in your repository.
3. Under **Source**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.

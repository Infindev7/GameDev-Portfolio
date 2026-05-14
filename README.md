# GameDev Portfolio

Production-ready React + TypeScript + Vite portfolio with automated GitHub Pages deployment.

## Tech Stack

- React 19
- TypeScript
- Vite 8
- ESLint

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview the production build locally:

```bash
npm run preview
```

## GitHub Pages Deployment

This repo includes a workflow at `.github/workflows/deploy-pages.yml` that automatically deploys on pushes to `main`.

### One-time GitHub setup

1. Push this repository to GitHub.
2. In GitHub, go to `Settings -> Pages`.
3. Under `Build and deployment`, set `Source` to `GitHub Actions`.
4. Ensure your default branch is `main` (or update the workflow branch if needed).

### How base paths are handled

- For project pages (`https://username.github.io/repo-name/`), the workflow sets `VITE_BASE_PATH` to `/<repo-name>/`.
- For user/org pages (`https://username.github.io/`), it sets `VITE_BASE_PATH` to `/`.

No manual base-path edits are required for standard GitHub Pages setups.

## Environment Variables

- `VITE_BASE_PATH` (optional locally): overrides Vite's `base` path.
- In CI, this is set automatically by the deploy workflow.

Example local build with a custom base:

```bash
VITE_BASE_PATH=/my-custom-base/ npm run build
```

For Windows PowerShell:

```powershell
$env:VITE_BASE_PATH='/my-custom-base/'
npm run build
```

## Production Checklist

- Run `npm run build` with no TypeScript/ESLint blockers.
- Keep secrets out of the client bundle (`VITE_*` variables are public).
- Verify routing and static asset paths using `npm run preview` before deploy.

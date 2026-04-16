# Deploy Guide

## Vercel

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Use these settings:
   - Framework Preset: `Other`
   - Build Command: leave empty
   - Output Directory: `.`
4. Deploy.

The included `vercel.json` is ready for a static deployment.

## GitHub Pages

1. Push this project to GitHub.
2. Open repository settings.
3. Go to `Pages`.
4. Set Source to `Deploy from a branch`.
5. Select the branch and `/root`.
6. Save.

Because this app uses relative paths, it can be served from the repository root without a build step.

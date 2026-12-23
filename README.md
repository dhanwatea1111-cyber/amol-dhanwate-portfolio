# Amol Dhanwate — Developer Portfolio

A responsive light-theme React portfolio built with Vite.

## 1. Run locally

Install Node.js (LTS), then open this folder in VS Code or a terminal:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## 2. Update your personal details

Open `src/main.jsx` and edit the `profile` object near the top:

- `email`
- `phone`
- `linkedin`
- `github`

Replace placeholders with details you want publicly visible. You may also edit the location and project descriptions.

## 3. Add your real project screenshots

Create image files in `public/images/`. Only add screenshots you are authorised to publish. Do not publish internal HAL information, real production/HR data, confidential manuals, credentials, network diagrams or proprietary source code without permission.

The current design uses CSS illustrations and project descriptions, not fabricated screenshots of your actual applications. You can add a screenshot section after obtaining approval.

## 4. Build for production

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## 5. Free hosting options

### Vercel (simple option)
1. Create a GitHub repository and push this project.
2. Sign in to Vercel using GitHub.
3. Import the repository.
4. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
5. Deploy. Vercel will provide a public URL.

### GitHub Pages
You can also deploy with GitHub Pages. Configure Vite's `base` in `vite.config.js` to match your repository name and use a GitHub Pages deployment workflow. Vercel is the simpler first deployment route.

## Important content notes

- The factory simulation project is described as using synthetic scenario inputs, not actual company production or HR data.
- Patent wording is deliberately cautious: it says the development work contributed to a technology reported as patented and does not claim formal inventor or patent-holder status.
- Check your employment agreement and obtain approval before publicly identifying internal projects or using organisation names, logos, screenshots, data or architecture details.

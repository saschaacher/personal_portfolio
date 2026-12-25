[![CI](https://github.com/saschaacher/personal_portfolio/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/saschaacher/personal_portfolio/actions/w
orkflows/ci.yml)

# Portfolio website

Personal portfolio of Sascha Acher, built with React, TypeScript, Vite and Tailwind CSS. The contact form sends messages through [EmailJS](https://www.emailjs.com).

## Getting started

You need the Node.js version in `.nvmrc` and [gitleaks](https://github.com/gitleaks/gitleaks#installing), which the pre-commit hook uses.

```bash
npm install
cp .env.example .env.local   # then add your EmailJS IDs
npm run dev
```

## Scripts

| Command                | What it does                            |
| ---------------------- | --------------------------------------- |
| `npm run dev`          | Start the dev server                    |
| `npm run build`        | Type-check and build to `dist/`         |
| `npm run preview`      | Serve the production build locally      |
| `npm run lint`         | Check the code with ESLint              |
| `npm run typecheck`    | Check types only                        |
| `npm run format`       | Format all files with Prettier          |
| `npm run format:check` | Check formatting without changing files |

## Checks

- **Before each commit**, Husky runs gitleaks on the staged changes, then ESLint and Prettier on the staged files.
- **On pushes to `main` and on pull requests**, GitHub Actions checks formatting, linting and the build, and scans the full git history with gitleaks.

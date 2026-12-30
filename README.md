# Stark & Sage Solutions website

Responsive company website and SocialSell AI product page, built with React, TypeScript, and Vite.

## Pages

- `/` — company website
- `/socialsell-ai/` — product landing page
- `/privacy/` — privacy policy
- `/404.html` — error page

## Develop locally

```sh
npm ci
npm run dev
```

## Build

```sh
npm run build
```

Vite writes the deployable site to `dist/`. The project root must contain `package.json`, `src/`, `public/`, and `socialsell-ai/`.

## Form configuration

Set `VITE_FORMSPREE_FORM_ID` in the hosting build environment to the Formspree form ID. It is a public client-side form identifier, not a password. `.env.example` shows the variable name.

## Analytics

Set `VITE_GA_MEASUREMENT_ID` (it looks like `G-XXXXXXXXXX`) in the hosting build environment to turn on Google Analytics. Visitors are asked first, and nothing loads unless they accept. Without it, there is no banner and no tracking.

## Hostinger

See [DEPLOY_TO_HOSTINGER.md](DEPLOY_TO_HOSTINGER.md) for the GitHub deployment settings.

The SocialSell AI interface and conversations are illustrative and do not connect to Instagram or WhatsApp.

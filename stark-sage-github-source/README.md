# Stark & Sage Solutions website

Responsive company website and SocialSell AI product page, built with React, TypeScript, and Vite.

## Pages

- `/` — company website
- `/socialsell-ai` — product landing page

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

## Hostinger

See [DEPLOY_TO_HOSTINGER.md](DEPLOY_TO_HOSTINGER.md) for the GitHub deployment settings.

The SocialSell AI interface and conversations are illustrative and do not connect to Instagram or WhatsApp.

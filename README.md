# Stark & Sage AI Solutions

A responsive Stark & Sage corporate website and dedicated SocialSell AI product landing page, built with React, TypeScript, and Vite.

## Pages

- `/` — Stark & Sage company website
- `/socialsell-ai` — SocialSell AI product landing page

## Run locally

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

## Connect the enquiry form

The contact form uses Formspree's standard form endpoint. Until a real Formspree ID is configured, the fields remain visible, submission is disabled, and a direct email option is shown.

1. Create a form in your [Formspree dashboard](https://formspree.io/) and set its target email to `info@starkandsage.com`.
2. Copy the form ID shown in the dashboard's Integration section.
3. Create `.env.local` in the project root and set `VITE_FORMSPREE_FORM_ID=your_actual_form_id`.
4. Restart the development server, or add the same variable to your hosting provider's build environment before deploying.

Once configured, the form posts the visitor's name, business name, email, phone, service interest and message to Formspree.

## Hostinger deployment

Run `npm run build` and upload the **contents** of `dist/` to the site's document root (commonly `public_html`). The build includes `dist/socialsell-ai/index.html` for the dedicated product URL and a `.htaccess` file for clean route handling. Configure `VITE_FORMSPREE_FORM_ID` in the build environment before deployment if the enquiry form should submit to Formspree.

Product screens and conversations on `/socialsell-ai` are illustrative front-end demonstrations. They do not connect to Instagram or WhatsApp. Confirm current product integrations and feature availability with the team before making product commitments.

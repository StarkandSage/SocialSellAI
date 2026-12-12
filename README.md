# Stark & Sage AI Solutions

A responsive single-page corporate website built with React, TypeScript, and Vite.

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

The contact form is wired to Formspree's standard form endpoint. To activate it:

1. Create a form in your [Formspree dashboard](https://formspree.io/) and set its target email to `info@starkandsage.com`.
2. Copy the form ID shown in the dashboard's Integration section.
3. Create `.env.local` in the project root and set `VITE_FORMSPREE_FORM_ID=your_form_id`.
4. Restart the development server, or add the same variable to your hosting provider's build environment before deploying.

The form ID is a public endpoint identifier, not a private API key. Once configured, the form posts the name, email, topic, and message to Formspree. Until then, the page provides a direct email link instead of showing a nonfunctional form.

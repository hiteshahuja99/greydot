# GreyDot Consulting website

Static React site (Vite).

    npm install
    npm run dev      # local development
    npm run build    # production files in dist/

Hosting: upload the contents of `dist/` to any static host (Netlify, Vercel, GitHub Pages, cPanel).

Editing content: all main copy, clients, roles, team and contact details are in `src/content.js`.
Section headings are in `src/App.jsx`.

Enquiry form: sends each enquiry through FormSubmit (https://formsubmit.co) to the email in `content.js`.
One-time activation: after the site is live, submit the form once, then click the confirmation link
FormSubmit emails to that address. Enquiries arrive only after that. Test again after changing domain or email.

Client logos: run `npm run logos` to fetch what can be found, then check each file. Or put each file in `src/assets/clients/` (SVG preferred, or PNG/JPG/WebP) with these names, then rebuild:

    epsilon-carbon.svg
    lico-materials.svg
    aura-energy.svg
    matter-motor-works.svg
    huse.svg
    meridian-enterprises.svg
    welspun.svg
    upl.svg
    giesecke-devrient.svg
    landis-gyr.svg
    wadhwani-foundation.svg
    esds-software-solutions.svg
    la-technologies.svg
    nirvana-solutions.svg
    mobileum.svg

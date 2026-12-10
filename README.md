# GreyDot Consulting website

Static React site (Vite).

    npm install
    npm run dev      # local development
    npm run build    # production files in dist/

Hosting: Netlify (builds and publishes on every push to `main`).

Editing content: all main copy, clients, roles, team and contact details are in `src/content.js`.
Section headings are in `src/App.jsx`.

Enquiry form: uses Netlify Forms, so it only works when hosted on Netlify. `public/__forms.html` registers the
form; keep its field names in step with `src/components/Contact.jsx`. In Netlify, form detection must be on and an
email notification must point to the recipient. Changing `content.js` does not change who receives enquiries.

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

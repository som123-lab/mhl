
# Melanated Health Logistics LLC — website prototype

A responsive, eight-page React + Vite prototype built from the supplied MHL website brief. It is an initial React preview, **not** the final Google Sites deliverable.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production output is written to `dist/`. Deploy the project to Cloudflare Pages or another static hosting provider using:
- Build command: `npm run build`
- Build output directory: `dist`

For a client-side routed site, configure the host to serve `index.html` as the fallback for application routes.

## Pages

1. Home `/`
2. About & Executive Leadership `/about`
3. Healthcare, Laboratory & Logistics Services `/services`
4. Clinical Education, Maternal Health & Holistic Wellness `/education`
5. Certifications, Credentials & Compliance `/credentials`
6. Government Contracting, Corporate Services & B2B Partnerships `/corporate`
7. Health Fairs, Community Events & Corporate Wellness `/community`
8. Appointments, Business Inquiries & Contact `/contact`

## Prototype behavior and safety

- All six inquiry form types validate required fields and email formats in the browser.
- Form success is a **local demo state only**. No email or data is sent to MHL.
- Do not enter PHI, medical history, Social Security numbers, payment details or confidential clinical information.
- The payment CTA is disabled until MHL supplies an approved payment URL. No card details are collected and no transaction is simulated.
- Appointment requests are not confirmed bookings.
- Credential entries remain unverified placeholders.
- Service descriptions are inquiry pathways, not a representation that all services are currently operational.
- Testing/diagnostic analysis is distinguished from specimen collection and may be provided by third-party laboratories.
- Leadership content uses only the supplied names, titles and responsibility areas. Portraits are replaceable initials placeholders.
- No testimonials, awards, certifications, contracts, completed events, insurance acceptance or partnerships have been fabricated.

## Main files

- `src/data.js`: navigation, service directory, credentials and editable company placeholders.
- `src/components/Layout.jsx`: header, mobile navigation, footer, page hero and CTA.
- `src/components/Forms.jsx`: reusable, validated frontend inquiry forms.
- `src/pages/`: eight page components.
- `src/styles.css`: brand system, responsive layouts and styling.
- `index.html`: SEO title, meta description and Open Graph defaults.

## Information needed from MHL

1. Approved logo files, leadership portraits and any approved biographies.
2. Business phone, email, mailing address and approved social profile URLs.
3. Confirmed service list, operational status, geographic service area and service-specific prerequisites.
4. Verified credentials and publication approvals; no sensitive credential numbers should be public.
5. Approved capability statement and company profile.
6. Confirmed laboratory/vendor relationships and exact scope of third-party services.
7. Approved payment URLs, payment methods and insurance participation details.
8. Approved privacy policy, terms, cookie practices and contact-data retention process.
9. Form destination and secure backend or Google Forms configuration; avoid collecting PHI through general forms.
10. Appointment scheduling provider/calendar and notification routing.
11. Approved event schedules, registration links, pricing and instructor information.
12. Final Google Sites content/layout decisions and Google Sites implementation access.

## Google Sites handoff

This React prototype is intended as a design and content reference. Recreate the approved page structure, navigation, content, forms, payment links and document embeds in Google Sites for the final client deliverable. Google Sites is a separate implementation; this repository does not publish a Google Sites site.

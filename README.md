# Copper Ridge Security website

Static site for Copper Ridge Security LLC, hosted on Azure Static Web Apps. No build step, backend, form, or third-party JavaScript.

The practice is **fractional and virtual CISO advisory** for B2B SaaS, AI startups, healthcare organizations, and growing commercial businesses in the DMV and across the U.S. Copy is advisory only: strategy, governance, readiness, and security program orchestration. The client’s team and providers implement and operate. Certification and authorization decisions remain with the relevant assessment and authorizing bodies.

## Preview locally

From this directory:

```bash
python -m http.server 8000
```

Open `http://localhost:8000/`. Opening `index.html` as a file is not a supported preview, because links and assets use domain-root paths.

## Pages

- `/`: Home. Fractional and vCISO advisory for SaaS, AI, and healthcare, with an interactive next-step selector.
- `/services/`: Leadership, SOC 2 / ISO 27001 / HIPAA readiness, enterprise security reviews, AI security governance (`#ai-governance`), security program orchestration (`#orchestration`, with `#implementation` kept as an alias), resilience, and a short federal teaser. Vulnerability program guidance links to the External Exposure Snapshot and External Pen Test. Architecture and data protection links to the Cloud & M365 Review.
- `/services/external-exposure-snapshot/`: External Exposure Snapshot. Discovery only, for the domains and public IP addresses listed in the signed authorization. The Snapshot does not exploit vulnerabilities.
- `/services/external-pen-test/`: Supervised external penetration testing, only under the client’s signed authorization. Pricing is scoped per engagement.
- `/services/cloud-m365-review/`: Read-only Cloud & M365 configuration review. No changes are made.
- `/fractional-ciso/`: Who we work with, use cases, engagement options, and advisory-only FAQs. Pricing is scoped to the engagement.
- `/approach/`: How an advisory engagement runs, with commercial scenarios. Replaces `/past-performance/`.
- `/federal/`: CMMC, NIST SP 800-171, RMF / ATO, FedRAMP, ISSO/ISSM, and contract or teaming advisory. Linked from the footer and from teasers, not the top navigation.
- `/about/`: Founder and firm. Pete Birring’s current role is described only as CISO for U.S. operations at a global technology company.
- `/contact/`: Mailto and copy-email. No form and no booking embed. Do not send PHI or other sensitive data.
- `/privacy/`: Website and contact privacy, including the same no-PHI notice.
- `/llms.txt`: Plain-Markdown directory for AI search and LLM crawlers. A file at the site root, not an HTML page. It summarizes the firm, services, geography, exclusions, public contact details, and canonical page links.
- `/404.html`: Not-found page. `noindex`, and no canonical URL.
- `/assets/Capability-Statement.pdf`: December 22, 2026 unified one-page capability statement covering the five core advisory services, company data, and federal, enterprise, and subcontracting support.
- `/assets/Capability-Statement-Federal.pdf`: The same December 22, 2026 unified one-page capability statement, linked from `/federal/`.

`/past-performance` and `/past-performance/*` redirect to `/approach/` with HTTP 301 in `staticwebapp.config.json`.

Google Search Console verification is the file `googled74ca6e40d91a087.html` at the site root. Its route in `staticwebapp.config.json` sets headers only. It does not redirect or rewrite the file, so `https://copperridgesecurity.com/googled74ca6e40d91a087.html` is served as that file. `trailingSlash` is omitted on purpose: Azure Static Web Apps `auto` mode redirects every `.html` request to an extensionless path, which would hide the verification file. Directory pages still redirect to their trailing-slash URLs with explicit 301 routes, and `/index.html` redirects to `/`. The same pattern covers `/services/external-exposure-snapshot`, `/services/external-pen-test`, and `/services/cloud-m365-review`. The verification-file route is unchanged. `/llms.txt` uses the same pattern: headers only, with `content-type: text/plain; charset=utf-8`. That route does not redirect or rewrite the file.

## Contact behavior

Address: `info@copperridgesecurity.com`.
Phone: `443-814-5017`.

Email actions open the visitor’s mail application. The copy action copies the public address. If clipboard access is unavailable, the address is selected and the page explains how to copy it. There is no contact form, analytics script, or external font.

Some links carry an `interest` query parameter. The contact page uses an allowlist to choose an email subject (`vciso`, `program`, `interim`, `readiness`, `review`, `ai`, `federal`). Other values are ignored.

## Editing

- Content: each page’s `index.html`.
- Shared styling: `assets/styles.css`.
- Navigation, reveal effects, service tabs, and clipboard behavior: `assets/site.js`.
- Brand artwork: `assets/ridge-sculpture.svg` and `assets/favicon.svg`.
- Search metadata: each page’s title, description, canonical URL, Open Graph and Twitter cards, and structured data, plus `sitemap.xml`, `robots.txt`, `llms.txt`, and the Google Search Console file `googled74ca6e40d91a087.html`.
- Deployment routing and the `/past-performance/` redirect: `staticwebapp.config.json`.

Stylesheet, script, and capability-statement URLs include a version query. Update that value when those files change.

Do not publish unverified clearance, staffing, client names, performance statistics, UEI, CAGE, or certification claims. Do not name an employer. Add contracting identifiers only after confirming the facts and permission to publish.

## Design and accessibility

White and graphite palette, copper accents, system typography, and original vector artwork. Mobile navigation, keyboard-operated service tabs, visible focus, skip links, native FAQ disclosures, and reduced-motion support are included.

Hosting headers and the custom 404 are defined for Azure Static Web Apps. Pull requests against `main` produce a preview deployment. This package is for the root-domain Azure site, not GitHub Pages subdirectory hosting.

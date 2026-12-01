# Copper Ridge Security website

A complete static redesign for the existing `PBirringCRS/crs-website` repository and Azure Static Web Apps setup. No build system, backend, form account, or third-party JavaScript is required.

## Upload the redesign

1. Download a backup of the current repository using **Code > Download ZIP** in GitHub.
2. Extract `Copper_Ridge_Website_Redesign.zip` on your computer.
3. Open [your existing repository](https://github.com/PBirringCRS/crs-website) and select **Add file > Upload files**.
4. Drag the extracted files and folders into GitHub. The top-level `index.html`, `assets`, `services`, `fractional-ciso`, and other folders must appear at the repository root. Do not upload the ZIP itself or a surrounding folder.
5. Commit the files to the branch you want to deploy. Your existing workflows run on `main`.
6. Open **Actions** and verify that the Azure deployment succeeds, then visit the live website and test its navigation, contact links, and capability download.

The upload ZIP omits `.github`, so it does not replace the deployment workflows or deployment-secret references already in the repository. Existing files not included in an upload are not deleted. No deployment credentials are included in this package.

A red workflow status already appeared in the supplied repository screenshot. This redesign does not establish whether your existing Azure deployment credentials are valid. If deployment fails after upload, read the failing job in Actions before changing credentials or deleting workflows.

## Review before uploading

Open the separate `Copper_Ridge_Redesign_Preview.html` file in a browser to review all pages offline. It contains the design, interactions, artwork, and capability download in one file. Its narrow preview option shows the responsive layout.

To run the actual site files locally, serve this directory with a static HTTP server. For example, from this directory run `python -m http.server 8000`, then open `http://localhost:8000/`. Opening `index.html` directly is not a supported preview because the production site uses paths relative to the domain root.

## Pages

- `/`: Home and interactive service selector.
- `/fractional-ciso/`: Fractional and virtual CISO, engagement options, and FAQs.
- `/services/`: Leadership, compliance readiness, implementation, federal programs, and resilience.
- `/past-performance/`: Our approach, using the existing URL so old links still work. Engagement examples are explicitly illustrative.
- `/about/`: Founder, approach, company information, and core NAICS.
- `/contact/`: Direct email, copy-email action, phone, and subject-specific email links.
- `/privacy/`: Plain-language website and contact privacy information.
- `/404.html`: Custom not-found page.
- `/assets/Capability-Statement.pdf`: Updated one-page capability statement.

## Contact behavior

Contact address: `info@copperridgesecurity.com`.
Phone retained from the existing site: `443-814-5017`.

Email actions open the visitor's configured email application. They do not send a message automatically. The copy action copies the public email address. If clipboard access is unavailable, it selects the address and explains how to copy it. There is no contact form, data submission endpoint, analytics script, or external font dependency.

Some CISO and teaming links carry an `interest` query parameter. The contact page uses an allowlist to select a relevant email subject. Unrecognized values are ignored.

## Editing

- Content: edit each page's `index.html`.
- Shared styling: `assets/styles.css`.
- Navigation, reveal effects, service tabs, and clipboard behavior: `assets/site.js`.
- Brand artwork: `assets/ridge-sculpture.svg` and `assets/favicon.svg`.
- Search metadata: each page's title, description, canonical URL, and structured data, plus `sitemap.xml` and `robots.txt`.
- Deployment routing: `staticwebapp.config.json`.

The stylesheet and script URLs include a version query. Update that value when revising those assets. Capability links are also versioned to avoid reusing an older cached PDF.

The package does not publish unverified clearance, staffing, client, performance-statistic, UEI, CAGE, or certification claims. Add contracting identifiers or named client examples only after confirming the current facts and permission to publish.

## Design and accessibility

The site uses a white and graphite palette with copper accents, generous spacing, system typography, and original vector artwork. It does not use Apple's assets, logos, or proprietary fonts. Mobile navigation, keyboard-operated service tabs, visible focus indicators, skip links, native FAQ disclosures, and reduced-motion support are included.

Hosting headers and the custom 404 response are defined for Azure Static Web Apps. The upload package is intended for the existing root-domain Azure deployment. It has not been converted to GitHub Pages subdirectory hosting.

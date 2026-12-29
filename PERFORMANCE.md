# A Life in Motion · release review

Windows Chromium, local production build, 29 December 2026.

The homepage uses a separately loaded Three.js keyboard, articulated avatar and football. The career scene loads near the viewport. Hidden scenes pause drawing. Reading mode uses static renders. Homepage filters are stored in the URL.

## Browser checks

- First contentful paint in one journey-suite run was 404 ms on desktop and 1,132 ms in a reduced-motion mobile viewport with 4× CPU throttling, 100 ms latency and 200,000 bytes/s download. A separate visible Chrome run measured 2,112 ms. These local observations do not measure WebGL readiness or deployed performance.
- Visually inspected 1440 × 900, 1920 × 1080, 1366 × 768, 1024 × 768, 390 × 844, 430 × 932 and 360 × 800. Used desktop Chrome viewport emulation. Physical phone performance and a sustained 60 FPS remain unverified.
- The walkthrough covered pointer response, scrolling both ways, project navigation, back navigation, gallery filters, chapter selection, leadership, recognition, the fallback and mobile controls. The reader suite checked the four HTML readers and PDF links.
- The secondary route suite covered 13 pages and 56 internal links with no reported issues after fixing the recognition letter contrast. Automated axe checks cover serious and critical findings on tested states. They cannot certify full accessibility.
- The original published portfolio and all seven primary reference URLs were opened in Chrome. Awwwards loads more results dynamically. The Prezi embed and Phiboux onboarding limited the interaction review. The design uses original models and actual application screens.

## External evidence

The four linked GitHub project repositories, profile, DealSignal Radar, two live app URLs, MathDial, PMLR and AI Shots post returned HTTP 200. The LinkedIn profile returned 999 to automated requests. These checks do not establish ongoing availability or authenticated access.

FruitLocal and RupeeLens captures use locally rendered public UI. The recordings use fresh, isolated SQLite demo data. FruitLocal shows catalogue and item details. RupeeLens shows spending, transactions, insights and budgets. RAG Battle Arena includes a genuine comparison screen. The job tool shows its public workspace. Payment completion, private employer screens, family correspondence and award scans are excluded. The Nano EPL section uses original team renders, the app design, the S9 workflow role description and the award wording. The CV PDF is generated from the public page. The private master CV is excluded.

The ignored output/qa directory contains screenshots, walkthrough.webm, journey.json, links.json, v3.json, readers.json and secondary-pages.json. See README.md for local testing and deployment.

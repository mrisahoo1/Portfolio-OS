# Mrityunjay Sahoo · A Journey Through Curiosity

This redesign lives on `feature/motion-portfolio`. The existing production project is `portfolio-os`. The journey uses original Three.js miniatures, local fonts, a native scrolling timeline, six articulated GLBs and server-rendered review routes. All examples run locally on fictional or explicitly attributed data. The guide at /about#ask searches curated answers in the browser.

## Run locally

Use Node 26 (tested on Windows), npm and a current browser. PowerShell users can use npm.cmd and npx.cmd.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. No service credentials are needed. For the production check use separate terminals for the local server and browser tests.

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run start -- -H 127.0.0.1 -p 3210
```

```sh
npx playwright install chromium
npm run test:browser
```

Set PORTFOLIO_TEST_URL to change the test origin. Screenshots, reports and the WebM walkthrough are generated in ignored output/qa. The homepage is a single guided tour. MJ introduces each chapter with visible text and optional speech synthesis. Update the narration in data/host.ts, scene data in data/journey.ts and the linked cards in components/Evidence.tsx. /journey redirects to / and the browser retains chapter fragments. The Nano EPL archive is at /nano-epl. The project screenshots in public/work come from the deployed RAG and job search apps and local builds of FruitLocal and RupeeLens. The first journey load is progressive. Use World overview to jump to a scene, the left and right arrows to move one stop, and Escape to close exhibits. Rendering quality includes a reading option. Quick review is available independently at /about. The printable CV is /cv.

## Update content

| File | Content and evidence |
| --- | --- |
| data/profile.ts | Approved contact and social information |
| data/journey.ts | Chapter copy, scene IDs, personal memories, awards, AI Shots episode link, later prototype examples and sitemap |
| lib/career.ts | Education, employment, expertise, evidence notes and optional portfolio CV URL |
| data/portfolioKnowledge.ts | Offline answers and citations |
| lib/projectCases.ts | Four checked repositories, screenshots and live URLs |
| lib/studies.ts | Accessible summaries, cover descriptions, PDF and archive URLs |
| components/ResearchExhibit.tsx | Chart inputs and calculator assumptions |
| components/LeadershipHub.tsx | Volkswagen exhibits and the family letter reflection |

Keep the order of chapters aligned with the scene dispatch in components/world/render.ts. Use the existing IDs to keep shared links working. Replace pdfUrl or archiveUrl with a checked HTTPS link for external hosting. Never copy a master CV, unredacted letters, certificates or credential files into public. The downloadable PDF is a print export of the public /cv summary. Regenerate it from that route when the public summary changes.

## Full-length HTML editions

The study index, individual study summaries and FruitLocal project link to both HTML and the supplied PDF. The /read routes render the manuscript on the server. A contents rail follows the current page. The reader includes a larger type option, paper and dark modes, direct figure links, original source links, PDF page anchors, downloads and print styles. The PDF viewer determines whether #page is honoured.

The four JSON files in data/readers and the original figures in public/studies/figures are committed build inputs. The editable archive and the master CV stay outside the repository. To reproduce the conversion with Python 3.12 and pypdf installed, run the following command with a local path to the supplied archive.

```sh
python scripts/import-studies.py /path/to/Sahoo_Frozen_Portfolio_Studies.zip
```

The importer checks the archive manifest and the exact public PDF files. It matches manuscript text against each corresponding page after excluding running headers, list markers, line breaks and spacing differences. It exports 35 pages with 16 figures, 17 tables and 47 source links. New document layouts require review of the style rules and header extraction. Always review the source and permissions before adding any files. Run scripts/check-readers.mjs against the production preview to check that the served PDF bytes, text, images and links match.

## Assets and licences

- scripts/avatars.mjs defines hair, complexion, clothing, facial geometry, proportions and named joints. Run `node scripts/avatars.mjs` to regenerate public/models/stage-0.glb through stage-5.glb. The runtime articulates rigid parts, so keep the torso, head, eye, arm and leg joint names when replacing models. The likeness is stylised, using the existing MS-1 portrait as a visual reference.
- components/world contains the editable original geometry for the neighbourhood, campus, factory, library, studio, labs, workshop and observatory. Run `node scripts/render-posters.mjs` against a local production server after changing geometry, then rebuild. Stills and the social image are renders of this project.
- The three WebP covers under public/studies are original AI-generated editorial illustrations. The author-supplied PDFs and MathDial ZIP are unchanged. Their respective authors and cited works retain their rights. No employer video or private certificate is embedded. Existing project screenshots and profile photos come from the original portfolio repository.
- Three.js, React, Next.js and Sharp use their upstream licences (MIT for Three.js, React and Next.js, Apache-2.0 for Sharp). Manrope and Instrument Serif use the SIL Open Font License. Lucide uses ISC with additional notices for Feather-derived icons. See installed package licence files for notices.

## Evidence and release review

Career and education follow the academic master CV, pages 1–2, the owner’s brief and Volkswagen amendment, with the subsequent AI Shots correction. The linked Volkswagen post corroborates the series name and theme. The owner confirmed the first presentation and Q2 2024 Debutant Award. The family story is a supplied reflection. The printed CV is a summary. Check final permission for photos, email, project links and distribution of the supplied public studies before release. Confirm any new childhood memory or named prototype with the owner first.

The MathDial results come from study 01 figure 5 and the included reproducibility archive. Study 02 figures 6–7 give five fictional policies. Study 03 gives the store series and the ₹91 to 86% share scenario. FruitLocal’s engineering brief gives the proposed reservation sequence. Local demo scores and synthetic examples do not establish product performance. See PERFORMANCE.md for link and demo coverage.

## Verification

See [the QA and performance report](PERFORMANCE.md) for the test environment, measured results and limitations. The local screenshots and browser recording are excluded from deployments.

## Deployment

Leave the current production URL in place during review. Confirm .vercel/project.json points to the existing portfolio-os project using `vercel project inspect portfolio-os`. Check preview access protection with the owner before uploading a preview. With permission, deploy the reviewed branch using `vercel deploy`. Only promote an approved build after checking the preview, attachments, production alias and linked Git branch. Merging to main may trigger production deployment. Never commit .env.local, .vercel or output.

# Portfolio verification · 29 December 2026

The local production build uses Next.js 16.2.6, React and Three.js. Verification ran in Chromium on Windows. Browser measurements reflect individual runs on this computer.

## Measurements

| Test | Desktop | Mobile viewport |
| --- | ---: | ---: |
| First contentful paint on the landing page | 192 ms | 672 ms |
| Stationary WebGL scene before caching | 6.5 FPS | 17.4 FPS |
| Stationary WebGL scene after caching | 24.3 FPS | 30 FPS |

The landing page test used 1440 × 900 and 390 × 844. The latter used reduced motion, 4× CPU throttling, 100 ms network latency and a download limit of 200,000 bytes per second. First contentful paint records when text or other content appears. It does not measure a fully interactive 3D scene.

The frame test used a separate unthrottled Chromium session at 1366 × 768 and 390 × 844. The browser reported ANGLE Vulkan SwiftShader software rendering. After a two-second warm-up, scripts/profile-journey.mjs counted clears of the main WebGL drawing buffer over five seconds on the opening chapter. The build caches the environment on slow devices when the camera is stationary, draws the animated foreground separately and returns to full 3D during motion. Overview rendering pauses once the map settles. At desktop size this sample fell below the 60 FPS goal. Measure sustained frame times on physical phones and hardware-accelerated laptops before release.

## Coverage

- Production build, TypeScript, lint and eight Node tests. The tests exercise retrieval and budgeting logic, permission changes, stock holds, duplicate detection, ranking and reconciliation.
- Browser checks covered 13 secondary routes and 50 internal links. The journey suite covered overview selection, university, factory, library, leadership, recognition, history, later chapters, replay, football, mobile controls, reduced motion and WebGL failure. The frame test also checked scrolling both ways and context loss.
- HTML edition checks verified 35 pages, 16 figure images, 17 tables and 47 source links from the manuscripts. The importer compared body content with the frozen PDFs. Browser checks compared the rendered text with the import and the served PDF bytes with the local originals. External references were preserved as supplied. Their continued availability is outside the automated checks.
- Chromium checks include phone portrait at 390 × 844, narrow layouts at 320 × 720 or 320 × 640, landscape at 844 × 390 and desktop. Automated axe checks flagged no serious or critical issues on the tested states. Manual keyboard and screen-reader review on physical devices remains advisable.
- Run npm run test:browser and node scripts/profile-journey.mjs against the server described in README.md. Raw results, original screenshots and walkthrough.webm are in output/qa.

## Limitations and release decisions

The models are rigid articulated GLBs with procedural movement. They approximate likeness and age changes. The camera follows a chain of miniature islands. The avatar changes stage while moving between them. Several exhibits open from the chapter action or scene rather than having individually animated object interactions. Some transitions, seated performance, hand contact and environmental effects are simplified. Generated covers are editorial illustrations. The assistant uses curated answers offline. The printable HTML CV remains the public version until a separate portfolio CV is approved. Verify consent for public distribution of contact details, public studies, linked media and the Q2 2024 recognition date at release. The master CV and private evidence remain outside the public assets. No remote deployment was made.

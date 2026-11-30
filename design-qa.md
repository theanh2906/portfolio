# Light Systems Studio - Design QA

Date: 2026-10-15

final result: passed

## Scope and evidence

The user switched from the third displayed concept to the first displayed concept, Light Systems Studio. The implementation stays in the existing React/Vite portfolio and uses real Three.js geometry. The previous Workshop QA is preserved in `docs/workshop-design-qa-2026-10-15.md`.

- Source visual truth: `resources/qa/systems/selected-reference.png`, 1487 x 1058 pixels, the first displayed generated result `exec-1f6f49b1-2cb1-4ff5-8427-6cb845515fb1.png`.
- Production preview: `http://127.0.0.1:4173/`.
- Implementation: `resources/qa/systems/desktop-final.png`, 1440 x 1024 pixels, CSS viewport 1440 x 1024, deviceScaleFactor 1.
- Normalization: aspect-preserving source fit to 1439 x 1024 inside a 1440 x 1024 off-white canvas. No stretching or browser chrome.
- Same state: page top, light theme, closed navigation/disclosures, neutral scene orientation. The implementation adds an accessible motion control.
- Full comparison: `resources/qa/systems/comparison-final.png`, source left and implementation right, opened and inspected together.
- Focused comparisons: `comparison-typography.png`, `comparison-scene.png`, `comparison-selected-work.png` in the same directory, all opened and inspected.
- Generous review captures: `desktop-review.png` and `mobile-review.png`.

The selected image establishes the composition, typography and glass/metal material direction. The hero is an interactive procedural assembly with real lighting, transmission, metal maps and shadows; its exact surfaces and camera differ from the offline concept render. The ProductCrew feature illustration follows the same materials without importing the concept's invented product labels or interface. Actual product screenshots remain separately identified in the project notes. These are intentional scope choices, rather than a pixel-identical rendering claim.

## Findings and iteration history

1. [P1, fixed] Initial contact shadows formed an opaque gray floor with a visible rectangular edge. Evidence: `desktop-initial.png` and `desktop-refined.png`. The renderer used an opaque clear alpha, which also affected the contact-shadow render target. Enabled transparent renderer alpha and removed the redundant hard-shadow floor. `desktop-alpha-fix.png`, `desktop-final.png` and the final scene comparison show a soft isolated shadow and clean background.
2. [P2, fixed] The initial metal was too dark and coarse, and the underside LED was occluded by the plinth. Removed the unnecessary roughness map, reduced bump intensity, adjusted the material/environment, and moved the LED onto the visible front face. Evidence: `desktop-shadow-fix.png`, `desktop-reflection.png`, final scene comparison.
3. [P2, fixed] Navigation was clustered at the right, and the featured project title sat too low relative to the target. Centered the desktop navigation, adjusted feature copy alignment, and raised the isolated project artwork. Final desktop and focused comparisons were inspected.
4. [P2, fixed] The 320/390px headline approached the viewport edge instead of preserving the page gutter. Reduced the narrow-screen display sizes. Final geometry and `viewport-320.png`, `viewport-390.png`, `mobile-review.png` show the full two-line headline within the content area.
5. [P2, fixed] The email address wrapped its final character onto a second line at 390px. Added bounded responsive sizing and kept the address on one line, with a separate 44px copy control. Final production captures `mobile-contact.png`, `mobile-contact-320.png` and geometry assertions confirm both fit without overlap.
6. [P2, fixed] An additional boundary check reproduced 2px horizontal overflow at 640px. Made the tablet headline size fluid. Production `viewport-640.png` and `final-polish-checks.json` verify the fix, including adjacent 639/700px and 1049/1050px boundaries.

No actionable P0/P1/P2 issue remains in the verified scope.

## Required fidelity surfaces

- **Fonts and typography:** self-hosted Inter supplies display, navigation and body text. The bold two-line sans-serif headline, tight tracking and quiet supporting text match the selected direction. Lower sections use the same family. Headline wrapping, contact text and visible focus were inspected at narrow and wide widths.
- **Spacing and layout:** 56px desktop gutters, centered navigation, approximately 550px hero, career strip, two-column ProductCrew feature and divider-separated content. The scene stacks under the introduction on tablet/mobile; supporting projects and detailed sections become one column. No horizontal overflow in the verified widths.
- **Colors and tokens:** off-white `#fdfdfb`, ink `#101722`, muted text `#626c79`, emerald `#006e57` and pale neutral dividers. The design supports one light theme. Focus, hover, paused/disabled and copy-status states remain visible.
- **Image quality:** actual WebGL canvas verified; local brushed-metal texture and generated ProductCrew art share the selected palette. The project art has genuine transparent alpha. The fallback poster is a clean screenshot of the actual neutral Three.js scene, captured with sibling labels/controls hidden. Actual ProductCrew and AI Trip Planner images retain snapshot captions; System Monitor remains labeled conceptual.
- **Copy/content:** hero text follows the selected concept. Existing CV facts, all experience details, skills, education, contact destinations and the original PDF remain intact. Company names come from the profile data. No new impact metrics or production-status claims were added.

## Verification

Playwright Chromium 153.0.8010.12 with software WebGL on the local production preview. Main evidence: `resources/qa/systems/checks.json`; fault scenarios: `failure-checks.json`; final responsive fixes: `final-polish-checks.json`. The three corresponding verification scripts are under `resources/qa/` and are git-ignored with the captures.

- `npm run build`, `npm run lint`, `git diff --check`: passed. Git emitted informational line-ending notices.
- Normal flow: no JavaScript/page errors or HTTP errors. The final CSS-only polish was rebuilt and independently checked in production.
- Real WebGL canvas and ready state; pointer input generated draw calls. Measured idle and paused intervals produced zero additional draw calls. This is behavioral evidence, not an FPS benchmark.
- Reduced-motion preference disables scene motion. Offscreen pointer input and a simulated document visibility signal each produced zero additional draw calls. Native OS window hiding was not tested.
- Main viewport checks: 320, 390, 768, 1024, 1100, 1280, 1440, 1920px. Final boundary checks: 639, 640, 700, 1049, 1050px, plus mobile email geometry at 320/390px.
- All internal anchors resolve. Work navigation activates correctly; View project and both Explore project links reach their matching project notes.
- ProductCrew case study and OPSWAT disclosures open/close. Mobile menu opens, closes on selection, and Escape restores focus. Keyboard skip link focuses main content.
- CV downloads with its original filename. Served bytes match the local original, SHA-256 `22EABBA4D7F120CFB9B9993CE20894D1824EE8D2FB002D1F2FF95141372FD85D`.
- Email copy succeeds; injected clipboard rejection yields a readable fallback message. All image assets decode.
- Unavailable WebGL, actual `WEBGL_lose_context`, and an aborted scene chunk all show the decoded local poster. All three HTML project links continue to work. Expected import/network errors are confined to the intentionally aborted chunk scenario.
- ProductCrew screenshot opens full-size, 1280 x 720, with bytes matching the original asset.
- React review checked lazy loading, effects, resource/listener disposal, visibility handling, fallback boundaries, menu and accessibility; no further concrete issue found.

## Images inspected

Full and focused comparisons; final desktop/mobile review captures; viewport captures at 320, 390, 640, 768, 1024, 1100, 1280 and 1920px; desktop experience/case study/contact; mobile menu/project list/case study/contact/keyboard focus; WebGL fallback. The fault-scenario captures were also inspected, including the full-size product screenshot. Screenshots are actual browser renders, not AI-generated verification evidence.

## Limits and follow-up polish

- Chromium viewport emulation does not establish physical iOS/Safari behavior, GPU performance or an accessibility audit.
- The Three.js module is lazy-loaded, approximately 255KB gzip; Vite reports its size. Existing Browserslist freshness warnings remain. No dependency maintenance was mixed into this redesign.
- No unit-test suite is configured. The separate ProductCrew runtime and current release status were not revalidated.
- Optional P3: further tune glass reflections, edge geometry and offline-render likeness after the user reviews the interactive direction.

## Implementation checklist

- [x] Resolve and inspect the first displayed concept.
- [x] Apply the light/emerald design and native interactive Three.js assembly.
- [x] Preserve existing content and distinguish conceptual art from product screenshots.
- [x] Verify interactions, responsive boundaries and failure states.
- [x] Fix observed defects, recapture and inspect the affected UI.
- [x] Keep the local preview available for user review; do not deploy or publish in this turn.

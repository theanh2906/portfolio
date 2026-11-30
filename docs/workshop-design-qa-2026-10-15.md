# Engineer's Workshop - Design QA

Date: 2026-10-15

final result: passed

## Scope and visual target

The user selected the third displayed generated concept, the warm Engineer's Workshop, and requested an implementation with Three.js in the existing portfolio. The earlier Career Profile QA is preserved in `docs/career-profile-design-qa-2026-09-08.md`.

- Source visual truth: `resources/qa/workshop/selected-reference.png`, 1487 x 1058 pixels.
- Production implementation: `http://127.0.0.1:4173/`.
- Desktop evidence: `resources/qa/workshop/desktop-final.png`, 1440 x 1024 pixels, CSS viewport 1440 x 1024, deviceScaleFactor 1.
- Reference normalization: aspect-preserving fit to 1439 x 1024 inside a 1440 x 1024 parchment canvas. No image stretching.
- Same state: page top, light theme, navigation menu and disclosures closed, centered resting scene. The implementation additionally exposes a motion control.
- Full comparison: `resources/qa/workshop/comparison-final.png`, normalized reference left and implementation right.
- Focused comparisons: `comparison-typography.png`, `comparison-scene.png`, `comparison-selected-work.png` in the same directory. These were opened and inspected in addition to the full comparison.

The generated concept is an art-direction target. Its desk is implemented as real-time Three.js geometry with local material maps, lighting and soft shadows. It is not a flattened hero screenshot or a claim of pixel-identical photographic rendering. The monitor displays the existing ProductCrew development screenshot; generated concept interface text and speculative product logos were not carried into the implementation.

## Findings and comparison history

1. [P1, fixed] Canvas fallback content triggered the error callback even when WebGL was supported. R3F mounts fallback DOM children inside its canvas. Replaced the side-effecting fallback component with static content and kept renderer errors in a boundary. A separate readiness callback was corrected so React StrictMode cleanup could not leave the scene marked as loading. Final evidence: production checks report one actual canvas and ready state, plus working fallback under deliberately unavailable WebGL.
2. [P2, fixed] Early scene wood was too orange, the rug read as flat yellow, and key-light shadows were hard. Evidence: `desktop-first.png`. Neutralized material tint, exposed the woven texture, softened/rebalanced lighting and added bounded-sample soft shadows. Reopened `desktop-final.png` and focused scene comparison show natural warm wood and coherent material detail.
3. [P2, fixed] The first wide scene was too small relative to the selected hero. Refined its wide-screen camera and zoom; kept aspect-aware camera fitting on narrow screens. Final wide composition keeps the large serif introduction, readable CTAs and a prominent desk without covering the headline. Verified 320, 390, 768, 1024, 1440 and 1920px.
4. [P2, fixed] Narrower-screen project annotations crossed dark scene objects. Added parchment label backing, kept hotspot hit areas at least 44px high, and removed the decorative caption on mobile. Reopened final 320/390/768/1024 screenshots; labels remain readable and inside the viewport.
5. [P2, fixed] Generated thumbnail backgrounds produced visible cream squares. Used three independent ImageGen background-removal edits and verified genuine alpha in the optimized WebP outputs. Final selected-work comparison shows isolated objects blending into the page.
6. [P2, fixed] Initial display type was too narrow/light and hiding a line break joined words in the selected-work heading. Replaced it with self-hosted DM Serif Display, tuned responsive sizes, and preserved explicit word separation. Final focused typography and selected-work comparisons were inspected.
7. [P1, fixed] An early fallback poster capture included sibling HTML labels and controls, which duplicated them when rendered as a fallback image. Recaptured only the clean scene region with HTML overlays hidden. Final `webgl-fallback.png` was reopened: each project label appears once, and the unavailable motion control is absent.
8. The first browser test read scroll-spy state before its requestAnimationFrame update. The check now waits for the active state. This was a test synchronization correction; no product-code workaround was applied.

No actionable P0/P1/P2 issue remains in the verified scope.

## Required fidelity surfaces

- **Fonts and typography:** local DM Serif Display provides the bold editorial display treatment; existing Inter supplies navigation and body copy. Font licenses are included. The two-line hero hierarchy, small rust eyebrow, readable text and intentional wrapping were checked on desktop/mobile. No headline clipping was observed.
- **Spacing and layout:** 56px desktop page margins, horizontal navigation, approximately 608px hero, and divider-separated four-column selected work follow the target composition. Tablet and mobile adapt the same hierarchy without horizontal overflow. The mobile menu, content disclosures and contact areas were opened and inspected.
- **Colors and tokens:** parchment `#f3efe6`, dark brown `#30271f`, rust `#a64425`, muted olive/wood details. Focus, hover, disabled and copy-status states are explicit. This design supports a light theme; no dark-theme UI is advertised.
- **Image quality and assets:** the hero is an actual procedural 3D scene, explicitly requested by the user. Generated raster thumbnails/material maps share the warm visual direction; alpha backgrounds were verified. Original ProductCrew and AI Trip Planner screenshots retain their labels. System Monitor remains identified as a conceptual illustration. The fallback poster is captured from the actual clean Three.js scene.
- **Copy and content:** CV-derived facts, all experience details, six skill groups, education, contact destinations and the original CV remain intact. Project summaries avoid new impact metrics or production claims. Project screenshots do not establish the current status of their separate applications.

## Browser verification

Playwright with Chromium 153.0.8010.12, local production preview, light color scheme. Full check output is `resources/qa/workshop/checks.json`; the local verification harness is `resources/qa/verify-workshop.cjs` (both git-ignored).

- `npm run lint`: passed.
- `npm run build`: passed.
- `git diff --check`: passed, apart from informational local line-ending notices.
- No JavaScript console errors, page errors or HTTP errors in the normal flow.
- Actual WebGL canvas, scene-ready state and cursor-driven rendering verified.
- Demand rendering: no additional draw calls while idle in the measured interval; pointer movement produced draw calls; motion pause returned to zero additional calls. These checks are behavior evidence, not an FPS benchmark.
- System reduced motion disables pointer motion and smooth scrolling; the disabled control explains the preference.
- No horizontal overflow at 320, 390, 768, 1024, 1440 and 1920px; all project hotspots remained inside the viewport and at least 44px high.
- All internal anchors resolve. Three hero hotspots navigate to their matching project notes. Navigation scroll-spy activates Projects.
- ProductCrew case study and OPSWAT disclosures open/close. Their expanded states were captured.
- CV download succeeds with the original filename; the served file's SHA-256 equals the original file in `public/`.
- Email copying succeeds; an injected clipboard rejection produces the readable fallback message.
- All image assets decode successfully.
- Mobile menu opens, Escape closes it and restores focus; selecting a section closes the menu.
- Keyboard skip link focuses the main content; visible focus was captured.
- Deliberately unavailable WebGL renders the local poster with the same working HTML project links. Fallback was visually inspected.
- Additional targeted checks verified the full-size ProductCrew screenshot popup, actual WebGL context loss, failed lazy scene-chunk loading, and navigation from the resulting static fallback. Results are in `resources/qa/workshop/failure-checks.json`.

## Screenshots inspected

Within `resources/qa/workshop/`:

- `desktop-final.png`, `viewport-320.png`, `viewport-390.png`, `viewport-768.png`, `viewport-1024.png`, `viewport-1440.png`, `viewport-1920.png`.
- `mobile-final.png`, `mobile-hero-projects.png`, `mobile-projects.png`, `mobile-menu.png`, `mobile-case-study.png`, `mobile-contact.png`, `mobile-keyboard-focus.png`.
- `desktop-case-study.png`, `desktop-experience.png`, `desktop-contact.png`, `webgl-fallback.png`.
- The full and focused comparisons listed above.

## Intentional adaptations and limits

The 3D desk and chair are a modeled interpretation of the concept; small props, background wall art, foreground blur and handwritten decoration differ. Text and navigation remain semantic HTML, and project annotations remain keyboard-accessible links outside the canvas. The additional motion control, static fallback and detailed career sections support the existing portfolio's behavior beyond the single concept frame.

Testing used desktop Chromium and responsive emulation, not physical mobile devices, Safari or a screen reader. GPU frame rates, battery use and low-end-device benchmarks have not been measured. The scene is a separate approximately 946 KB minified / 252 KB gzip lazy chunk; Vite's large-chunk notice is expected for the Three.js renderer. Browserslist freshness and occasional plugin-timing notices are non-blocking.

The install audit reports 11 pre-existing dependency advisories (8 high, 2 moderate, 1 low). All 11 affected packages have the same versions as the original lockfile; the added Three.js packages are not named in that report. No unrelated dependency remediation was mixed into this visual change.

Three.js emits a non-blocking `THREE.Clock` deprecation notice from R3F's internal clock. The scene uses the supported PCF shadow map mode with Drei soft shadows; the removed PCFSoftShadowMap mode is not requested.

The work is available as a local preview for user review. No release packaging, deployment, commit or push was performed.

## Implementation checklist

- [x] Selected concept resolved and inspected.
- [x] Real Three.js scene and matching individual image assets integrated.
- [x] Browser functionality and responsive geometry verified.
- [x] Final images and normalized comparisons opened and inspected.
- [x] P0/P1/P2 findings fixed and affected evidence recaptured.
- [x] Build, lint and whitespace checks complete.
- [x] Preview retained for user review.

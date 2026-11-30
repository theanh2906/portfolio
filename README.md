# Tang The Anh - Portfolio

A responsive, CV-led portfolio built with React 19, TypeScript and Vite. The Light Systems Studio design combines an off-white and emerald palette, bold Inter typography and a real Three.js assembly of glass and metal system modules. A career company strip leads into the featured ProductCrew row, supporting projects and detailed career information.

## Development

Requires Node.js 22.12+.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

```sh
npm run lint
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

The production output is `dist/`. The site is static and does not need a backend or environment variables.

## Implementation

The hero is a procedural Three.js scene rendered through React Three Fiber 9 and Drei 10. Exploded emerald-glass plates, dark service modules, brushed-metal panels and signal connections form a conceptual systems illustration. Its metal texture is local, and studio reflections are generated with Three.js `RoomEnvironment`; the scene does not fetch a remote environment map.

The scene loads through a separate lazy module and uses demand rendering, a device-pixel ratio capped at 1.5, and pointer-driven parallax. Motion pauses offscreen or when the browser tab is hidden. Visitors can pause it manually; the system reduced-motion preference disables it. Scene errors and unavailable WebGL use the local `architecture-poster.webp` fallback. Project navigation remains native HTML outside the canvas, including in the fallback state.

## Source map

- `src/data/profile.ts`: CV-derived identity, work history, projects and skills.
- `public/Tang_The_Anh_Senior_Fullstack_NZ_Resume.pdf`: original downloadable CV.
- `src/App.tsx`: navigation, selected work, project notes and contact actions.
- `src/components/ArchitectureHero.tsx`: lazy loading, scene controls, visibility handling and static fallback.
- `src/components/ArchitectureScene.tsx`: procedural geometry, glass and metal materials, lighting and rendering behavior.
- `src/components/CareerSections.tsx`: experience disclosures, profile, skills and education.
- `src/components/ProductCrew.tsx`: source-researched ProductCrew case study.
- `src/App.css`: responsive layout and component styles.
- `src/index.scss`: local fonts, base styles, focus states and reduced-motion support.

The redesign preserves the existing CV-derived career facts and original downloadable CV. ProductCrew remains a separate source-researched project; see [ProductCrew content evidence](docs/productcrew-source-notes.md) for its source date and scope.

## Assets

Inter is self-hosted under `public/fonts/`, with its SIL Open Font License included. Project images, the fallback poster and scene texture are local WebP assets; the active design uses `public/images/systems/` for its new artwork.

The ProductCrew feature artwork and brushed-metal texture are generated assets. Their exact prompts and optimization details are recorded in [Systems asset provenance](docs/systems-assets.json). The feature artwork is a conceptual product illustration, not an application interface. The procedural hero is also conceptual.

Project notes distinguish these illustrations from actual application screenshots: the ProductCrew work board is a development snapshot, and AI Trip Planner is a public-demo screenshot captured on 2026-09-08. System Monitor's larger image is a conceptual illustration. These assets do not establish current product or production status.

## Verification

See [design-qa.md](design-qa.md) for the latest browser results, screenshots, verified states and limitations. Local screenshots and original assets are in the git-ignored `resources/` directory. No automated unit-test suite is configured.

Development and preview servers support local review. This implementation does not deploy the site or package an application; deployment remains a separate step after review.

# Le Musée des Réussites de l'Humanité

Single-page, French-language virtual museum for **La Nuit de l'Info 2026** (20th edition). This is a static site with locally bundled GSAP; its speculative exhibits and milestones are original fictional copy, not claims about actual future events.

The six-room museum is pinned to the viewport by GSAP ScrollTrigger. Scrolling scrubs a 3D room-and-artifact timeline, so the viewport stays still while exhibits fly forward into view. CSS-built artifacts keep the visual lightweight; this is intentionally illustrative rather than a WebGL scene.

## Run locally

Open `frontend/index.html` directly in a modern browser, or serve the `frontend` directory over HTTP. For example, from the project root on a machine with Python installed:

```powershell
python -m http.server 8000 --directory frontend
```

Then open <http://localhost:8000>. Any static HTTP server can be used. GSAP 3.13.0 and ScrollTrigger are included locally in `vendor/`; there is no package install or build step. No API key, database, or environment file is required.

In the six-room sequence, the page pins the museum scene while the scroll wheel scrubs through GSAP 3D transitions. Continue scrolling past the sixth room to resume ordinary page scrolling.

## Customize the museum

- **Colors and type:** edit the custom properties at the top of `styles.css` (`--paper`, `--ink`, the four accents, and font stacks).
- **Rooms and art:** update the six semantic room sections in `index.html`; each room's accent and CSS artifact are defined by its `.room--…` and `.artifact--…` styles in `styles.css`.
- **Scroll pacing and 3D entrances:** edit `setupImmersiveRooms()` in `app.js`; the GSAP timeline positions and durations control each room, caption, and artifact entrance. The six viewport-length scroll stages are set by the ScrollTrigger `end` value.
- **Exhibits and timeline:** edit the `exhibits` and `milestones` arrays in `app.js`. Exhibit entries include year, short story, impact, inspiration, category, and permanent/temporary collection.
- **Form:** the contribution form renders the submitted idea into the current page only. It deliberately does not transmit or persist contributions.

## Project files

- `index.html` — accessible semantic page structure and original French copy.
- `styles.css` — responsive layout, CSS-built art, reduced-motion fallback, and visual effects.
- `app.js` — exhibit rendering, GSAP room timeline, guided tour, local form, optional synthesized sound, and memory fade.
- `vendor/gsap.min.js` and `vendor/ScrollTrigger.min.js` — locally bundled GSAP 3.13.0 runtime and ScrollTrigger plugin.
- `vendor/README.md` — pinned animation dependency source and license reference.
- `confidentialite.html` — privacy information for the no-storage/no-tracking prototype.
- `_headers` — production response-header example for hosts that support the Netlify `_headers` format. Confirm the deployment provider applies these rules and serves the site over HTTPS.

## Accessibility and privacy

The page provides keyboard focus styles, a skip link, semantic landmarks, labelled controls, an accessible exhibit dialog, live form/tour status, and a `prefers-reduced-motion` fallback. The CSS illustrations are decorative and are hidden from assistive technology; the hero illustration has a text alternative. The two animation scripts are served locally. There are no external images, remote fonts, analytics, or cookies, so no cookie-consent banner is shown.

The form's required consent checkbox and 10-second client-side cooldown are usability measures, **not server-side security controls**. This demo has no backend and accepts no remote submissions. If a backend is added, validate and encode input on the server, add real per-client rate limiting, authentication/authorization where needed, strict CORS allowlists, CSRF protection as appropriate, secure data storage and deletion workflows, and a contactable privacy notice. Never treat browser-side validation or throttling as a security boundary.

The `_headers` file includes a restrictive CSP, anti-framing, MIME-sniffing, referrer, transport-security, and permissions headers. HSTS should only be enabled when the production domain is HTTPS-ready; confirm `includeSubDomains` and `preload` are appropriate for the actual domain before deployment. Static hosting and this file do not create an API or configure API CORS. Keep `.env` and private keys out of the publish directory. Before publishing from a Git repository, scan the full Git history for secrets; deleting a secret from the current tree does not remove it from history.

## Legal and security release checklist

- Add the event organizer's real legal identity, address, and contact details to the footer and privacy notice before public deployment. They are intentionally not invented in this prototype.
- Keep the publish root limited to `frontend/`; do not publish `.git/`, local configuration, or secret files.
- Verify response headers, HTTPS/HSTS behavior, CSP, and the final accessibility/performance results on the actual hosting provider. A Lighthouse score has not been measured here and is not guaranteed.
- Fonts use system stacks and illustrations are original CSS shapes; there are no external assets to license or credit.

### Security audit summary

No backend, API, credentials, database, authentication surface, cookies, or analytics are present. GSAP 3.13.0 and ScrollTrigger are pinned and bundled locally; the page makes no runtime request to a CDN. Dynamic visitor content is inserted with `textContent`/DOM methods (no unsafe HTML parsing), and the static hosting configuration supplies defense-in-depth security headers. The local form cooldown is not authoritative rate limiting. Production publication is blocked on adding real legal contact details and verifying host-level headers/HTTPS; any future server-side form requires a separate security review.

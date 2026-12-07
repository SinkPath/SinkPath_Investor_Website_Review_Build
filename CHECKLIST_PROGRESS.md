# SinkPath website rebuild — progress and verification

## Current build

**Multi-page investor-friendly review build created.** This supersedes the prior single-page revision.

### Implemented in source
- [x] Eight distinct pages: Home, Product, State of Industry, Market, Research, Team, Why SinkPath, Contact.
- [x] Persistent horizontal navigation across all pages.
- [x] Responsive mobile navigation with the two site controls available in the mobile menu.
- [x] Global light/dark mode switch. First visit follows the operating-system preference; a visitor's choice is saved in local storage.
- [x] Independent “For nerds” switch. It reveals additional technical detail on every page and persists across navigation.
- [x] Supplied SinkPath mark, brand palette, infrastructure photos, lab photo and technical figures used.
- [x] Product and State of Industry are separate pages.
- [x] Market page includes the market framework and commercial beachhead from the supplied investor deck, with assumptions and source notes.
- [x] Research page distinguishes lab-validated, model-checked and in-development readiness.
- [x] Austin design scenario is labelled illustrative and includes its assumptions.
- [x] Contact page includes usama@sinkpath.com, aditya@sinkpath.com and +1 470 908 0006.
- [x] Unfinalized pricing, revenue projections and fundraising placeholders from the latest deck are not presented as established facts.

## Static checks performed
- [x] All eight HTML pages parse.
- [x] Exactly one H1 per page.
- [x] No duplicate IDs found.
- [x] All image elements have alt attributes.
- [x] All local asset and page references resolve.
- [x] Every page has both desktop and mobile controls for theme and technical depth.
- [x] Every page contains a technical-depth panel.
- [x] JavaScript passes `node --check`.
- [x] Local HTTP server returns HTTP 200 for the homepage.

## Not yet verified
- [ ] Visual browser QA at desktop, tablet and mobile widths. Chromium navigation to localhost returned `ERR_BLOCKED_BY_ADMINISTRATOR` in this environment.
- [ ] Live testing of the switches and mobile menu in a real browser.
- [ ] Keyboard-only and screen-reader accessibility testing.
- [ ] Founder approval of names, roles, affiliations, biographies, portraits and program-mark wording.
- [ ] Technical-owner sign-off on model claims, validation statistics, Austin calculations, privacy/security statements and readiness labels.
- [ ] Verify both email addresses and phone routing.
- [ ] Verify external market citations and currentness.
- [ ] Confirm rights/permissions for partner/program marks and final approved logos.
- [ ] Domain, hosting, canonical URL, analytics and deployment checks.

## Master checklist status

The prior one-page revision's **289 / 361** count is historical and must not be treated as a verified completion count for this rebuild. The master Word checklist now states this explicitly and includes a current-build implementation audit note. A fresh item-by-item reconciliation is still required.

## Preview

From this folder, run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

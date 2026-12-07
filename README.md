# SinkPath public website — investor-friendly review build

## Preview locally
Run from this folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## Structure
- Home (`index.html`)
- Product (`product.html`)
- Industry (`industry.html`)
- Market (`market.html`)
- Research (`research.html`)
- Team (`team.html`)
- Why SinkPath (`why-sinkpath.html`)
- Contact (`contact.html`)
- Privacy and cookies (`privacy.html`)

## Visual style
Restyled (December 2026) to an academic profile layout: masthead with logo and utility switches, navy navigation bar, slim photo banner with breadcrumb page titles, ruled section headings, team profiles (photo, role, biography, contact) and a three-column footer with a legal bar. Type is Open Sans (Google Fonts) with DM Mono for technical labels.

## Global controls
- Dark mode switch in the upper-right header. Theme is saved in local storage and defaults to the operating-system preference on first visit.
- “For nerds” switch reveals additional technical material across relevant pages. The setting persists across navigation. The two switches are independent.

## Cookie consent and visitor analytics
`js/consent.js` shows a cookie banner on every page. Nothing is collected unless the visitor clicks Accept. After Accept, page views (IP, approximate location, device, browser, page, referrer) and an optional name and company are sent to a Google Sheet through a Google Apps Script web app. Sending is off until the web app URL is pasted into `CONFIG.endpoint` in `js/consent.js`. The Apps Script and setup steps are kept outside this repo.

## Content and claims
This is an investor-friendly review build based on the supplied style guide, investor deck, technical figures and prior website feedback. Market figures and technical validation numbers are reproduced from the supplied deck and explicitly attributed/qualified. Pricing, revenue forecasts, fundraising terms and other placeholder figures are not published. Team role/affiliation descriptions should receive founder approval before launch. Program names are shown for ecosystem context; no endorsement is implied.

## Notes
The current site uses the supplied project assets and a responsive static HTML/CSS/JS implementation. Google Fonts is used for DM Sans and DM Mono; if a fully offline deployment is required, self-host licensed font files and update the CSS. Browser-based visual QA and final technical/legal approvals remain outstanding.

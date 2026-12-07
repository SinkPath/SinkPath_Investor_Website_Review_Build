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

## Global controls
- Dark mode switch in the upper-right header. Theme is saved in local storage and defaults to the operating-system preference on first visit.
- “For nerds” switch reveals additional technical material across relevant pages. The setting persists across navigation. The two switches are independent.

## Content and claims
This is an investor-friendly review build based on the supplied style guide, investor deck, technical figures and prior website feedback. Market figures and technical validation numbers are reproduced from the supplied deck and explicitly attributed/qualified. Pricing, revenue forecasts, fundraising terms and other placeholder figures are not published. Team role/affiliation descriptions should receive founder approval before launch. Program names are shown for ecosystem context; no endorsement is implied.

## Notes
The current site uses the supplied project assets and a responsive static HTML/CSS/JS implementation. Google Fonts is used for DM Sans and DM Mono; if a fully offline deployment is required, self-host licensed font files and update the CSS. Browser-based visual QA and final technical/legal approvals remain outstanding.

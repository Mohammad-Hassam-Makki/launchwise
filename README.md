# LaunchWise

**Product Planning & Pricing Tool** for Innovation & Entrepreneurship, Assignment 2 of 3.

LaunchWise is a static web app for comparing product ideas, planning their development, calculating prices, analysing break-even points and selecting distribution channels. The original demonstration concept is **HostelMate Desk**, a foldable, adjustable study workstation for hostel beds and compact rooms. Three additional editable ideas demonstrate the ranking system. All sample prices, costs, and market assumptions are illustrative.

**Repository:** [github.com/Mohammad-Hassam-Makki/launchwise](https://github.com/Mohammad-Hassam-Makki/launchwise) (private).

## Features

- Idea board: add, view, edit, delete, search, filter and select products.
- Weighted evaluation: adjustable criteria, ratings, rankings and tie handling.
- Seven-stage tracker with status, completion date and notes per product.
- Pricing calculator, competitor comparison, internal/external checklists.
- Interactive canvas break-even chart with tooltips.
- Direct, indirect and dual distribution strategy selection.
- Dynamic one-page A4 report with Print / Save as PDF.
- Versioned localStorage data, JSON export/import and explicit demo reload.
- Responsive layouts, accessible controls, theme toggle and confirmation dialogs.

## Run locally

Open a terminal in this folder and run `python -m http.server 8765`, then visit `http://localhost:8765`. Any static server works. ES modules may not load when opening `index.html` directly with `file://`.

## Technology and structure

HTML5, CSS3, vanilla JavaScript ES modules, localStorage and HTML Canvas. No build process, backend, framework, account or paid API.

```text
index.html
css/style.css, print.css
js/app.js, data.js, finance.js
tests/finance.test.mjs
PLAN.md, TESTING.md, DEMO_SCRIPT.md, VIVA_PREPARATION.md,
SUBMISSION_CHECKLIST.md
```

`data.js` owns the versioned data structure and sample data. `finance.js` owns all formulas. `app.js` renders views and handles user interactions. Each product stores its own ratings, stages, pricing, checklist and distribution plan; weights and theme are shared settings. State saves automatically to `launchwise.v1` in localStorage. An invalid or corrupted stored value opens a safe empty workspace. Storage failure shows a toast. Data remains in the same browser until cleared or imported elsewhere.

## Financial formulas

Fixed cost/unit = fixed cost ÷ expected quantity. Total cost/unit = variable cost/unit + fixed cost/unit. Recommended price = total cost/unit × (1 + markup%). Revenue = selected price × quantity. Total cost = fixed cost + variable cost/unit × quantity. Profit = revenue − total cost. Margin = profit ÷ revenue × 100. Contribution/unit = selected price − variable cost/unit. Break-even units = fixed cost ÷ contribution/unit when contribution is positive. Minimum whole units = ceiling of break-even units. Score = sum(rating × criterion weight) ÷ 100. Development progress = completed stages ÷ 7 × 100.

Markup is applied to cost; profit margin divides profit by revenue. They are different percentages.

## Data transfer

Use **Export JSON** in the top bar to download all application data. Use **Import JSON** on the dashboard to select a valid LaunchWise version 1 JSON file. The app checks its structure and asks before replacing existing data. **Load demonstration data** also asks before replacing data. Export a backup before using either replacement action.

## Testing and deployment

Run `node tests/finance.test.mjs` for calculation assertions. See [TESTING.md](TESTING.md) for actual browser checks and remaining limits.

To deploy yourself on GitHub Pages, push this folder to a repository, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save. The app uses relative paths and needs no build step. **Live deployment URL: pending student deployment.** Record the URL after publishing and submit it with the repository link and demo video.

## Author

Mohammad Hassam Makki — University of Management and Technology (UMT), Lahore.

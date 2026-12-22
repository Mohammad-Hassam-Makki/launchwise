# LaunchWise implementation plan

## Assignment requirements

The assignment PDF requires an idea board with CRUD, weighted ranking, seven development stages, competitor pricing, internal and external pricing checklists, a break-even chart, direct/indirect/dual distribution, a print-friendly one-page summary, localStorage, JSON export, responsive HTML/CSS/JavaScript, an original idea, README, repository link, live link, and a two-minute demo video. The live deployment and video are manual submission steps requested by the student.

## Features and architecture

- Single-page static app with eight views: dashboard, ideas, evaluation, tracker, pricing (including checklists), break-even, distribution, report.
- ES modules separate sample data, persistence, calculations, and UI. One versioned state object is the source of truth; per-product fields live on each idea.
- Accessible semantic controls, responsive sidebar, cards, tables, forms, toasts, confirmation dialogs, print stylesheet.
- Original editable demo idea: HostelMate Desk, plus three comparison ideas. All numbers are illustrative.

## Data model

`{version:1, activeId, weights:{demand,profit,feasibility,innovation,advantage}, ideas:[{id,name,category,problem,solution,customers,usp,investment,notes,createdAt,updatedAt,ratings,stages:[{status,notes,completedAt}],pricing:{fixed,variable,quantity,markup,competitor,custom},checklist:{internal:{key:{checked,notes}},external:{...}},distribution:{type,reason,channels}}]}`.

## Calculations

- Weighted score = sum(rating × weight) / 100, only if weights total 100 and all ratings are 1–10. Equal scores share rank.
- Progress = completed stages / 7 × 100.
- Fixed/unit = fixed / quantity; total/unit = variable + fixed/unit; recommendation = total/unit × (1 + markup/100).
- Selected price = valid custom price if supplied, otherwise recommendation. Revenue = price × quantity; production cost = fixed + variable × quantity; profit = revenue − cost; margin = profit / revenue × 100.
- Contribution = price − variable; break-even = fixed / contribution when contribution > 0; minimum whole units = ceiling of exact break-even; break-even revenue = exact units × price; margin of safety = expected units − exact break-even units.
- Invalid or missing inputs yield a clear unavailable state, never NaN or Infinity.

## UI layout and file structure

`index.html`, `css/style.css`, `css/print.css`, `js/app.js`, `js/data.js`, `js/finance.js`, `js/ui.js`, documentation and ZIP. Desktop uses a sidebar and topbar; mobile uses a toggle and stacked content. The report has a dedicated A4 print layout.

## Development sequence

- [x] Read PDF and separate its requirements from the student's expanded request.
- [x] Create this plan.
- [x] Build data, calculations, and all views.
- [x] Test calculations and core functional flows in a browser.
- [x] Check five responsive widths and fix the discovered form and tie-ranking defects. Actual print preview remains pending.
- [x] Finish README, testing record, demo script, viva guide, submission checklist.
- [ ] Review files, commit, create and push private GitHub repository.
- [x] Create and verify source ZIP with preserved directory paths.
- [ ] Provide final delivery report after GitHub authentication and push.

## Testing strategy and acceptance criteria

Run calculation assertions for the supplied PKR example and edge cases. Exercise CRUD, persistence, import/export, score validation, stage and checklist isolation, distribution, chart, and report in a browser. Inspect desktop, tablet, and mobile widths (1440, 1366, 768, 390, 360 px) where tooling permits. Accept when all PDF features work, data survives refresh, numbers agree across views, layouts do not overflow, print fits one page for normal inputs, and no console errors remain. Record actual results and limitations in `TESTING.md`.

# Viva preparation

## Explain the project

LaunchWise helps an entrepreneur move from a product idea to a basic launch plan. The Idea Board stores ideas. A weighted scorecard compares them. A seven-stage tracker shows development progress. The calculator and chart estimate pricing, profit and break-even. Distribution cards help choose channels. The report assembles everything for printing.

HTML provides structure, CSS provides responsive and print layouts, and vanilla JavaScript handles calculations and interactions. localStorage saves JSON in the browser without a server. ES modules keep the data, formulas and interface separate. The app uses Canvas for an offline chart.

The scorecard multiplies each 1–10 rating by its weight and divides the sum by 100. Weights must total 100%. The break-even point is fixed costs divided by selling price minus variable cost per unit. Markup divides added price by cost; profit margin divides profit by revenue. At PKR 2,000 cost and PKR 2,600 price, markup is 30% while margin is about 23.1%.

The seven stages are idea generation, screening, concept development, commercial feasibility, product development, test marketing and commercialization. Direct distribution reaches customers without an intermediary. Indirect uses a retailer or distributor. Dual uses both.

Important functions: `financial()` centralizes pricing and break-even formulas; `score()` validates and calculates idea scores; `ranking()` sorts ideas and preserves ties; `progress()` counts completed stages; `load()` and `save()` manage localStorage; `render()` displays the current view; `drawChart()` paints the financial lines.

## Possible questions and answers

1. **What problem does LaunchWise solve?** It brings idea selection, planning and financial analysis into one simple tool.
2. **What is the original product idea?** HostelMate Desk, a foldable study workstation for small rooms and hostel beds.
3. **Why use HTML?** It gives semantic structure and accessible forms.
4. **Why use CSS?** It controls visual hierarchy, responsive layouts and printing.
5. **Why vanilla JavaScript?** It meets assignment constraints and keeps deployment simple.
6. **Why no backend?** The assignment calls for a static app and localStorage persistence.
7. **What is localStorage?** Browser key-value storage that survives page refresh.
8. **What are its limits?** It is device/browser specific, capacity is limited and users can clear it.
9. **Why export JSON?** To back up or transfer the complete application state.
10. **How is import protected?** The app checks version and basic structure, then asks before replacing data.
11. **How does ranking work?** Each rating is multiplied by its weight; results are summed and divided by 100.
12. **Why must weights total 100?** Otherwise a score would not represent the intended weighting.
13. **What happens with missing ratings?** That idea has no score or rank until all criteria are rated.
14. **What happens with tied scores?** Tied ideas share the same displayed rank.
15. **What is fixed cost?** A cost that does not change with the number of units in this model.
16. **What is variable cost?** Production cost added for each unit.
17. **How is recommended price calculated?** Total cost per unit multiplied by one plus the markup percentage.
18. **What is contribution per unit?** Selling price minus variable cost per unit.
19. **What is break-even?** The sales quantity where total revenue equals total cost.
20. **What if price is below variable cost?** Each unit loses contribution, so there is no finite break-even quantity.
21. **Why round break-even units up?** Products sell in whole units, so reaching the threshold requires the next integer.
22. **What is profit margin?** Profit divided by revenue, expressed as a percentage.
23. **What is different about markup?** Markup uses cost as the denominator; margin uses revenue.
24. **How is progress calculated?** Completed stages divided by seven, multiplied by 100.
25. **What is dual distribution?** Selling directly and through intermediaries.
26. **How does the app avoid unsafe HTML?** User text is escaped before insertion into rendered HTML.
27. **Why use a version number in JSON?** It lets the app reject incompatible formats safely.
28. **Can it work on GitHub Pages?** Yes, it uses static files and relative paths.

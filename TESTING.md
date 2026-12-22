# Test record

Tests run against the local static server on 22 December 2026. “Pass” records observed behavior. Items marked “Not run” need manual verification before submission.

| Case | Expected | Actual | Status |
|---|---|---|---|
| Demo pricing figures | Cost/unit 2,000; price 2,600; revenue 260,000; cost 200,000; profit 60,000; cheaper by 200; break-even ~45.45 and 46 whole units | Direct Node assertion returned all expected figures; browser displayed the figures | Pass |
| Add idea | New idea appears and becomes active | Test Lamp appeared as active | Pass |
| Edit idea | Name updates | Renamed to Test Lamp Revised | Pass |
| Search | Matching ideas only | Searching “Revised” showed only edited idea | Pass |
| Delete idea | Confirmation; idea and data removed | Dialog appeared; confirmed deletion removed idea | Pass |
| Weighted ranking | Default ratings rank all four ideas | HostelMate Desk ranked first at 8.3 | Pass |
| Invalid weights | Hide ranking and scores | Changing demand to 31% showed invalid state and no ranking | Pass |
| Development stage | Progress updates | Completing first stage displayed 14% | Pass |
| Pricing checklist | Per-product completion updates | Checking Production costs showed 6% overall in report | Pass |
| Break-even chart | Three lines and point, correct metrics | Canvas and accessible legend visible; 45.45 and 46 shown | Pass |
| Distribution | Strategy and reason save | Dual and reason appeared in report, persisted after refresh | Pass |
| Refresh persistence | State survives reload | Stage, checklist and distribution remained in dashboard/report | Pass |
| JSON export | Valid dated file downloads | `launchwise-2026-12-22.json` downloaded | Pass |
| Responsive widths | No page horizontal overflow; mobile menu | Checked 1440, 1366, 768, 390 and 360 px: scroll width equaled client width; mobile menu appeared at smaller widths | Pass |
| Browser errors | No console errors | Browser log query returned empty error list | Pass |
| Calculation edge cases | No NaN/Infinity | Automated assertions cover zero quantity, zero fixed costs, nonpositive contribution, overflow and ranking ties | Pass |
| JSON import, invalid file | Reject invalid structure and preserve data | Code path implemented; file chooser flow not exercised | Not run |
| Print to PDF | Fits one A4 page for normal inputs | Print stylesheet present; generated PDF/preview not inspected | Not run |
| Cross-product isolation | Product data independent | Data model stores product-specific fields; full browser flow not exercised | Not run |
| Mobile navigation click flow | Menu opens and navigates | Menu visibility checked; click flow not exercised | Not run |

The initial browser test discovered that the idea form navigated instead of saving. The submit button now handles the click explicitly, and the add/edit/delete flow was repeated successfully.

## Remaining limitations

- All data is local to the current browser/device. Users should export JSON for backups.
- Financial figures are illustrative and omit tax, financing and cash-flow timing.
- The chart is drawn with HTML Canvas rather than Chart.js, so it works offline.
- The print layout is designed for one A4 page for normal inputs, but very long user text can increase page count; printing needs a final manual preview.

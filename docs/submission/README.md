# Gezgin - Submission Documentation

The English project PDF was prepared on **14 December 2026** from the current **1.0.0 working tree**. It has **29 pages** and **35 original screenshots**. It covers all six PDF requirements in the provided course guideline:

| Requirement | PDF pages |
| --- | --- |
| Project name and short description | 1-2 |
| Tech stack | 3 |
| Setup and run instructions | 4-5 |
| Key features | 2, 6 |
| Screenshots of every app screen and modal type | 8-26 |
| Commit count | 7 |

The report also includes roles, test evidence, release limits, source references and photo attribution.

## Sources and reproduction

- `report.json`: English report content, captions, gallery layout and the recorded Git snapshot.
- `screenshots/`: 35 original JPEG captures of the running Expo web preview at a **390 x 844 CSS-pixel viewport**. They are labelled as web captures in the PDF. The empty collections and review queue reflect the capture account; no content was published to populate screenshots.
- `../../scripts/build-submission.swift`: macOS PDF generator using AppKit and PDFKit. It generates selectable text, links, a navigable outline and PNG page renders for inspection.

From the repository root on macOS:

```sh
swift -module-cache-path /tmp/gezgin-swift-cache \
  scripts/build-submission.swift \
  docs/submission/report.json \
  /tmp/gezgin-submission-output/Gezgin_Project_Documentation_EN.pdf
```

The generator checks body overflow and renders every page into `rendered/` beside the PDF. Review these images before distributing a regenerated report.

## Git snapshot and final hand-in

The recorded count is **2 commits**, measured with `git rev-list --count HEAD`, at revision `49153bfb594345f4ffbea6a8cfefac8ac641dc10`. The final application changes and this documentation were not committed at capture time. The PDF states that limitation and does not present uncommitted work as published repository history.

After the release is committed and pushed, update the Git record and setup snapshot note in `report.json`, then regenerate the PDF. The generator uses the recorded JSON rather than silently changing the commit count. Presentation/demo preparation is T23; repository synchronisation and clean-clone verification remain T24.

## Validation

- 14 December: `npm test` passed **58/58**; `npm run typecheck` passed.
- PDF: 29 rendered pages inspected; all 35 screenshot references resolved; required sections and page references checked.
- Earlier live Supabase, iPhone and export evidence is dated explicitly in the report. Android hardware testing is not claimed.
- No catalogue edits, new accounts or story submissions were made for the screenshot collection. The existing admin session was retained, and its Turkish/light appearance was restored.

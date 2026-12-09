# CiteSeeker

Cross-checks the in-text citations of a paper against its reference list. The .docx is read in the browser and is never uploaded.

## Run it

```
npm install
npm run dev
```

Open http://localhost:5173 and upload a .docx. `samples/sample-thesis.docx` has planted errors to try it with.

| Command             | What it does                            |
| ------------------- | --------------------------------------- |
| `npm run dev`       | Start the dev server                    |
| `npm run build`     | Typecheck and build to `dist/`          |
| `npm run test`      | Run the tests                           |
| `npm run typecheck` | Typecheck only                          |
| `npm run pretty`    | Format with oxfmt                       |
| `npm run sample`    | Regenerate `samples/sample-thesis.docx` |

## Deploy

Pushing to `main` builds, tests and publishes the site to GitHub Pages (`.github/workflows/deploy.yml`). In the repo's Settings → Pages, set Source to GitHub Actions once.

## How a check works

1. `lib/document` reads the .docx into paragraphs and splits it at the last "References" heading.
2. `lib/styles/apa` finds in-text citations and parses each reference entry into first-author surname and year.
3. `lib/matching` pairs them by first-author surname and year. A citation with no exact match is unlisted, and a reference no citation matches is uncited.
4. Formatting problems are collected along the way: `lib/styles/apa/checkFormatting.ts` checks each citation as written ("et al.", "&" vs "and", missing comma, 3+ authors, order inside parentheses), and `lib/formatting` checks that the reference list is alphabetical (within each section, when the list is split under subheaders like "Books").

## Layout

```
src/
  lib/            checking logic, no React
    document/     .docx reading and splitting
    styles/       one folder per citation style (APA now)
    matching/     citation-to-reference matching
    formatting/   reference-list order and grouping of repeated problems
    text/         small string helpers
  components/
    common/       shared pieces: Button, IssueCard, ComparisonRows, Logo, AppHeader
    upload/       upload page
    results/      results page, tabs, and one list per result type
  hooks/          usePaperCheck: runs a check and holds its state
  constants/      UI labels and messages
```

A new citation style is a folder in `lib/styles/` that implements `CitationStyle` and is registered in `citationStyles.ts`.

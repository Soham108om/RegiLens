# RegiLens

RegiLens is a CIN and LLPIN validation checker for the FileSure AI Builder Internship.

## Technology stack

- React
- TypeScript with strict mode
- Vite
- Vitest
- Playwright
- ESLint
- Prettier

No backend or UI framework is used.

## Current architecture

```text
src/
  app/                 Application shell
  components/          Input and parsed-result presentation
  domain/              Shared domain types and validation contracts
  input/               Pure newline parsing and normalization
  cin/                 CIN validator, lookup mappings, and decoder
  llpin/               LLPIN validator
  results/             Validator orchestration
  styles/              Global styles

tests/
  input/               Parser tests
  results/             Orchestration contract tests
  e2e/                 Playwright browser tests
```

The parser preserves original values and line numbers, trims surrounding whitespace, uppercases
alphabetic characters, ignores blank lines, and marks normalized duplicates. Blank-line
numbers are retained in `ignoredBlankLines`.

The UI displays a bulk input workspace, batch summary, validation filters, result table,
lookup-decoded fields, errors, and duplicate traceability.

## Installation

```powershell
npm install
```

## Development commands

```powershell
npm run dev
npm run build
npm run typecheck
npm run lint
npm run test
npm run test:watch
npm run test:e2e
npm run format
npm run format:check
```

## Current scope

- Strict TypeScript project foundation
- React/Vite application shell
- Pure input parser
- Shared domain types
- CIN and LLPIN structural/code-table validators
- Raw CIN/LLPIN decoding
- Result orchestration contract
- Parser, validation, orchestration, and UI-result tests
- Playwright browser interaction, accessibility, and responsive tests
- ESLint, Prettier, and Vitest configuration

## Format validation versus MCA verification

RegiLens validates the supplied CIN and LLPIN structural and code-table rules. It does not query
live MCA Master Data. A `Pattern Match` result does not prove that an identifier is currently
active or that a company/LLP is not struck off.

Live MCA verification requires a separate, explicitly approved integration.

## Browser testing

Install the Chromium browser used by Playwright:

```powershell
npx playwright install chromium
```

Run browser tests:

```powershell
npm run test:e2e
```

## Sanitized User-Visible Conversation Transcript

This transcript contains the user-visible conversation for the RegiLens development window.
It excludes confidential system/developer instructions, tool-internal data, secrets and
private identifiers.

<details>
<summary>Open the sanitized conversation transcript</summary>

### User — Milestone 0

Requested a repository discovery, requirements analysis and technical research report for
RegiLens. Required inspection of the repository, official CIN/LLPIN specifications, functional
requirements, architecture proposal, testing strategy, evaluation mapping and an ordered
implementation plan. Explicitly prohibited implementation or file changes.

### Assistant — Milestone 0

Reported that the workspace was empty and not a Git repository. Prepared a milestone report
covering repository inspection, provisional CIN/LLPIN format findings, official-source access
limitations, functional requirements, architecture, testing strategy, evaluation mapping,
technical risks and an implementation plan.

### User — Milestone 1

Requested project foundation and engineering setup for a React + TypeScript + Vite application.
Required strict TypeScript, ESLint, formatting, Vitest, modular architecture, shared domain types,
input parsing, validator interfaces, tests and documentation. Prohibited full CIN/LLPIN
implementation.

### Assistant — Milestone 1

Initialized the Vite project, corrected TypeScript/ESLint dependency compatibility, added strict
configuration, established the parser and domain contracts, added tests, initialized Git, and
reported all verification commands.

### User — Milestone 2, Phase 1

Requested repository audit and official rule verification before implementation. Required exact
test names and counts, authoritative source review, AI-work-record inspection and a report
without code changes.

### Assistant — Milestone 2, Phase 1

Verified the repository and baseline suite, reported 9 passing tests, inspected official and
government-source access, identified unresolved CIN/LLPIN rules, and recorded the absence of a
genuine `ai-chats` export.

### User — Milestone 2, Phase 2

Requested implementation of the core validation engine using the approved evidence boundaries.
Required pure CIN/LLPIN validators, classifier, decoder, orchestration and comprehensive tests.

### Assistant — Milestone 2, Phase 2

Implemented the core engine, added status and error contracts, added CIN/LLPIN validation and
decoding modules, added classifier and orchestration behavior, and reported 50 passing tests.

### User — Milestone 2.1

Requested an independent read-only code review of the implemented engine, tests and UI integration.

### Assistant — Milestone 2.1

Reported P0 issues including overly broad classification heuristics, disconnected UI validation,
stale UI messaging, missing MCA caveat communication, and test gaps. Provided a prioritized
correction plan.

### User — Milestone 2.2

Requested P0 corrections: tighten classifier rules, connect the engine to the UI, render useful
validation results, and add focused tests.

### Assistant — Milestone 2.2

Implemented deterministic classifier evidence rules, connected parsing to orchestration, rendered
per-line results and decoded fields, added the MCA caveat, and reported 58 passing tests.

### User — Milestone 2.3

Requested validation-engine hardening, safer decoder behavior, stronger domain unions and expanded
edge-case tests.

### Assistant — Milestone 2.3

Added direct decoder validation, narrowed domain result combinations, expanded all-position CIN
and LLPIN tests, and reported 88 passing tests.

### User — Milestone 2.4

Requested research and documentation only for official MCA specification evidence.

### Assistant — Milestone 2.4

Created `docs/mca-specification-evidence.md`, documented official India Code and MCA source access,
recorded verified, partially verified and unresolved rules, and stated that application code was
not modified.

### User — Milestone 2.5

Requested evidence-based validation policy changes to avoid presenting provisional pattern matches
as official structural validity.

### Assistant — Milestone 2.5

Changed result terminology to `PROVISIONAL_PATTERN_MATCH` and
`PROVISIONAL_PATTERN_MISMATCH`, added provisional interpretation labels, updated UI wording,
documentation and tests, and reported 88 passing tests.

### User — Milestone 3, Initial Audit

Requested a comprehensive QA audit of application behavior, browser interactions, accessibility,
responsive behavior and test coverage without editing.

### Assistant — Milestone 3, Initial Audit

Reported 88 passing unit/component tests, identified the absence of browser automation, no
browser binary, missing live result announcements, keyboard table-scroll gaps, responsive risks
and stale README wording.

### User — Milestone 3, Phase 2–5

Requested Playwright setup, browser interaction tests, accessibility improvements, responsive
testing, unit-test expansion and documentation corrections.

### Assistant — Milestone 3, Phase 2–5

Added Playwright and Chromium, created eight browser tests, added live result announcements,
keyboard-accessible table scrolling, focus styling, responsive overflow checks, unit edge-case
tests, README updates and cleanup. Reported 92 unit tests and 8 browser tests passing.

### User — Milestone 4

Requested an institutional FinTech dashboard redesign without changing validation behavior.

### Assistant — Milestone 4

Inspected the existing application and applied a focused dashboard redesign with reusable CSS
tokens, input and summary cards, result filters, responsive layout, status badges and preserved
validation behavior.

### User — FileSure Specification Update

Requested exact CIN and LLPIN behavior changes, including listing status, state/UT mappings,
year range, company classification mappings, LLPIN decoded fields and a footer disclaimer.

### Assistant — FileSure Specification Update

Added configured lookup mappings, field-specific validation errors, clean `Valid` / `Invalid`
statuses, LLPIN entity/listing/state/year/company-type output, footer disclaimer, and updated
tests. Reported 153 unit tests and 8 browser tests passing.

### User — Documentation and Repository Cleanup

Requested README, technical documentation, AI-chat export handling, repository cleanup,
secret checks and GitHub publication readiness.

### Assistant — Documentation and Repository Cleanup

Inspected the repository, identified no commits/remotes, no `ai-chats` directory, no screenshots,
no `.env` or secret-like files, and a failing baseline component test. Reported the exact
repository and test status without changing application behavior.

### User — Current request

Requested that the whole current chat window be placed in the README.

### Assistant — Current response

Added this sanitized user-visible conversation transcript to the README, excluding confidential
system/developer instructions, tool-internal data and secrets.

</details>

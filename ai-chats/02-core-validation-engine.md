# Milestone 2 — Baseline Audit and Core Validation Engine

> Conversation record segment from the supplied RegiLens Copilot Chat transcript. Original transcript lines: 1511–2672.

---

User: # RegiLens — Milestone 2, Phase 1: Repository Audit and Official Rule Verification
We are beginning Milestone 2: Core Validation Engine.

**Do not implement or modify application code yet.** First inspect the existing project and establish the evidence needed for a correct implementation.

## 1. Inspect the current repository
Workspace: `C:\Users\SOHAM SANIKA\OneDrive\Desktop\RegiLens`

Inspect:

- Current Git status and project structure.
- `package.json` and relevant TypeScript/Vitest configuration.
- Existing CIN and LLPIN types.
- Input parser and result orchestration.
- All existing tests.
Do not assume the previous milestone report is perfectly accurate. Verify the current files.

## 2. Run and audit the existing tests
Run the complete Vitest suite.

Report:

- Exact test file names.
- Exact individual test names.
- Pass/fail status for each test.
- Total tests passed and failed.
- Existing coverage gaps relevant to CIN and LLPIN validation.
Do not add tests or change implementation during this audit.

## 3. Verify identifier rules using authoritative sources
Research the official Ministry of Corporate Affairs (MCA) website, MCA forms and instruction kits, relevant government publications, and other primary government sources where applicable.

Investigate:

### CIN

- Total length and character positions.
- Listing-status characters.
- Industry/activity code structure and authoritative mapping.
- State and ROC code mapping.
- Incorporation-year rules and historical limitations.
- Company classification codes and their meanings.
- Registration-number rules.
- Whether any checksum or additional validation rule exists.

### LLPIN

- Exact identifier length and character pattern.
- Whether separators are permitted or only presentation formatting.
- Whether any character positions have documented meanings.
- Whether historical or foreign LLP identifiers require separate handling.
For every rule, record:

1. Rule being investigated.
2. Source title and direct URL.
3. Exact relevant evidence, including page or section where available.
4. Interpretation.
5. Confidence: Confirmed, Inferred, or Unresolved.
**Critical:** Do not treat third-party articles, examples, or repeated online claims as official proof. Do not invent mappings, allowed values, year ranges, or checksum rules. If an official source cannot be accessed or does not establish a rule, mark it unresolved.

Distinguish:

- Structural validity.
- Recognized code/mapping validity.
- Actual MCA registration or active status.
A structurally valid identifier must not be presented as proof of registration.

## 4. Preserve the AI work record
Inspect the existing `ai-chats` directory, if present. Do not fabricate, reconstruct, or edit conversation exports and present them as genuine exports.

If a genuine export requires manual action, report exactly what I need to do.

## 5. Deliver a Phase 1 report
Return:

- Repository audit.
- Exact baseline test results.
- Verified CIN rules and sources.
- Verified LLPIN rules and sources.
- Unresolved rules and their implementation implications.
- Recommended validation boundaries.
- Proposed test cases for the next phase.
Do not implement validation yet. Do not change the UI, install dependencies, commit, or deploy.

Wait for approval before proceeding to implementation.

Copilot: I’ll verify the current worktree and source files first, then run the complete baseline suite and research only primary government evidence.

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\package.json"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\tsconfig.app.json"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\vitest.config.ts"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\src\\domain\\types.ts"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\src\\input\\parse-identifiers.ts"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\src\\results\\orchestrate-identifiers.ts"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\src\\cin\\cin-types.ts"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\src\\llpin\\llpin-types.ts"
}

Find files matching `ai-chats/**/*`

Find files matching `tests/**/*.test.ts`

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\One\\Desktop\\RegiLens\\tsconfig.app.json"
}
Tool execution failed: Path does not exist

Ran terminal command: $ErrorActionPreference='Stop'; Write-Output 'WORKING_DIRECTORY'; (Get-Location).Path; Write-Output 'GIT_STATUS'; git status --short --branch; Write-Output 'TOP_LEVEL'; Get-ChildItem -Force | Select-Object Mode,Length,LastWriteTime,Name | Format-Table -AutoSize; Write-Output 'TRACKED'; git ls-files | Sort-Object

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\tests\\input\\parse-identifiers.test.ts"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\tsconfig.node.json"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\tests\\results\\orchestrate-identifiers.test.ts"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\tsconfig.json"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\vite.config.ts"
}

Search for `CIN|LLPIN|checksum|registration|active`

Search for `describe\(|it\(|test\(`

Ran terminal command: npm run test -- --reporter=verbose

Fetching [https://search.brave.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Num...](https://search.brave.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%22Rule+10%22&source=web)
Completed with input: {
  "url": "https://search.brave.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%22Rule+10%22&source=web",
  "max_length": 18000
}
Tool execution failed: Error: Failed to fetch https://search.brave.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%22Rule+10%22&source=web - status code 429

Fetching [https://search.brave.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Num...](https://search.brave.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%22five+digits%22&source=web)
Completed with input: {
  "url": "https://search.brave.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%22five+digits%22&source=web",
  "max_length": 18000
}
Tool execution failed: Error: Failed to fetch https://search.brave.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%22five+digits%22&source=web - status code 429

Fetching [https://search.brave.com/search?q=site%3Amca.gov.in+%22State+Code%22+%22Corpo...](https://search.brave.com/search?q=site%3Amca.gov.in+%22State+Code%22+%22Corporate+Identity+Number%22&source=web)
Completed with input: {
  "url": "https://search.brave.com/search?q=site%3Amca.gov.in+%22State+Code%22+%22Corporate+Identity+Number%22&source=web",
  "max_length": 18000
}
Tool execution failed: Error: Failed to fetch https://search.brave.com/search?q=site%3Amca.gov.in+%22State+Code%22+%22Corporate+Identity+Number%22&source=web - status code 429

Fetching [https://search.brave.com/search?q=site%3Amca.gov.in+%22LLPIN%22+%22AAA-%22+%2...](https://search.brave.com/search?q=site%3Amca.gov.in+%22LLPIN%22+%22AAA-%22+%22four%22&source=web)
Completed with input: {
  "url": "https://search.brave.com/search?q=site%3Amca.gov.in+%22LLPIN%22+%22AAA-%22+%22four%22&source=web",
  "max_length": 18000
}
Tool execution failed: Error: Failed to fetch https://search.brave.com/search?q=site%3Amca.gov.in+%22LLPIN%22+%22AAA-%22+%22four%22&source=web - status code 429

Fetched [https://www.bing.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%...](https://www.bing.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%22five+digits%22)
Completed with input: {
  "url": "https://www.bing.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%22five+digits%22",
  "max_length": 18000
}

Fetched [https://www.bing.com/search?q=site%3Amca.gov.in+%22State+Code%22+%22Corporate...](https://www.bing.com/search?q=site%3Amca.gov.in+%22State+Code%22+%22Corporate+Identity+Number%22)
Completed with input: {
  "url": "https://www.bing.com/search?q=site%3Amca.gov.in+%22State+Code%22+%22Corporate+Identity+Number%22",
  "max_length": 18000
}

Fetched [https://www.bing.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%...](https://www.bing.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%22Rule+10%22)
Completed with input: {
  "url": "https://www.bing.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%22Rule+10%22",
  "max_length": 18000
}

Fetched [https://www.bing.com/search?q=site%3Amca.gov.in+%22LLPIN%22+%22AAA-%22+%22fou...](https://www.bing.com/search?q=site%3Amca.gov.in+%22LLPIN%22+%22AAA-%22+%22four%22)
Completed with input: {
  "url": "https://www.bing.com/search?q=site%3Amca.gov.in+%22LLPIN%22+%22AAA-%22+%22four%22",
  "max_length": 18000
}

Fetched [https://www.bing.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%...](https://www.bing.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%22six-digit%22)
Completed with input: {
  "url": "https://www.bing.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%22six-digit%22",
  "max_length": 14000
}

Fetched [https://www.bing.com/search?q=site%3Amca.gov.in+%22LLPIN%22+%22AAA-3273%22](https://www.bing.com/search?q=site%3Amca.gov.in+%22LLPIN%22+%22AAA-3273%22)
Completed with input: {
  "url": "https://www.bing.com/search?q=site%3Amca.gov.in+%22LLPIN%22+%22AAA-3273%22",
  "max_length": 14000
}

Fetched [https://www.bing.com/search?q=site%3Amca.gov.in+%22Please+enter+a+valid+6-dig...](https://www.bing.com/search?q=site%3Amca.gov.in+%22Please+enter+a+valid+6-digit+Registration+No%22)
Completed with input: {
  "url": "https://www.bing.com/search?q=site%3Amca.gov.in+%22Please+enter+a+valid+6-digit+Registration+No%22",
  "max_length": 14000
}

Fetched [https://www.bing.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%...](https://www.bing.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%22State+Code%22)
Completed with input: {
  "url": "https://www.bing.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%22State+Code%22",
  "max_length": 14000
}

Fetching [https://search.brave.com/search?q=%22MCA+Find+CIN%22&source=web](https://search.brave.com/search?q=%22MCA+Find+CIN%22&source=web)
Completed with input: {
  "url": "https://search.brave.com/search?q=%22MCA+Find+CIN%22&source=web",
  "max_length": 12000
}
Tool execution failed: Error: Failed to fetch https://search.brave.com/search?q=%22MCA+Find+CIN%22&source=web - status code 429

Fetching [https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014_...](https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014_31032014.pdf)
Completed with input: {
  "url": "https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014_31032014.pdf",
  "max_length": 10000
}
Tool execution failed: Error: Failed to fetch https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014_31032014.pdf - status code 403

Fetching [https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014_...](https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014_04042014.pdf)
Completed with input: {
  "url": "https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014_04042014.pdf",
  "max_length": 10000
}
Tool execution failed: Error: Failed to fetch https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014_04042014.pdf - status code 403

Fetching [https://www.mca.gov.in/content/dam/mca/pdf/Companies_Registration_Office_and_...](https://www.mca.gov.in/content/dam/mca/pdf/Companies_Registration_Office_and_Fees_Rules_2014.pdf)
Completed with input: {
  "url": "https://www.mca.gov.in/content/dam/mca/pdf/Companies_Registration_Office_and_Fees_Rules_2014.pdf",
  "max_length": 10000
}
Tool execution failed: Error: Failed to fetch https://www.mca.gov.in/content/dam/mca/pdf/Companies_Registration_Office_and_Fees_Rules_2014.pdf - status code 403

Fetching [https://www.mca.gov.in/content/dam/mca/pdf/CompaniesRegistrationOfficeFeesRul...](https://www.mca.gov.in/content/dam/mca/pdf/CompaniesRegistrationOfficeFeesRules2014.pdf)
Completed with input: {
  "url": "https://www.mca.gov.in/content/dam/mca/pdf/CompaniesRegistrationOfficeFeesRules2014.pdf",
  "max_length": 10000
}
Tool execution failed: Error: Failed to fetch https://www.mca.gov.in/content/dam/mca/pdf/CompaniesRegistrationOfficeFeesRules2014.pdf - status code 403

Fetched [https://www.google.com/search?q=%22Corporate+Identity+Number%22+%22Companies+...](https://www.google.com/search?q=%22Corporate+Identity+Number%22+%22Companies+Registration+Office+and+Fees+Rules%22&gbv=1)
Completed with input: {
  "url": "https://www.google.com/search?q=%22Corporate+Identity+Number%22+%22Companies+Registration+Office+and+Fees+Rules%22&gbv=1",
  "max_length": 20000,
  "raw": true
}

Fetching [https://search.brave.com/search?q=%22Companies+(Registration+Offices+and+Fees...](https://search.brave.com/search?q=%22Companies+\(Registration+Offices+and+Fees\)+Rules,+2014%22+%22Corporate+Identity+Number%22&source=web)
Completed with input: {
  "url": "https://search.brave.com/search?q=%22Companies+(Registration+Offices+and+Fees)+Rules,+2014%22+%22Corporate+Identity+Number%22&source=web",
  "max_length": 16000
}
Tool execution failed: Error: Failed to fetch https://search.brave.com/search?q=%22Companies+(Registration+Offices+and+Fees)+Rules,+2014%22+%22Corporate+Identity+Number%22&source=web - status code 429

Fetched [https://r.jina.ai/http://www.google.com/search?q=%22Companies+Registration+Of...](https://r.jina.ai/http://www.google.com/search?q=%22Companies+Registration+Office+and+Fees+Rules+2014%22+%22Corporate+Identity+Number%22)
Completed with input: {
  "url": "https://r.jina.ai/http://www.google.com/search?q=%22Companies+Registration+Office+and+Fees+Rules+2014%22+%22Corporate+Identity+Number%22",
  "max_length": 20000
}

Fetching [https://search.yahoo.com/search?p=%22Companies+Registration+Office+and+Fees+R...](https://search.yahoo.com/search?p=%22Companies+Registration+Office+and+Fees+Rules%22+%22Rule+10%22)
Completed with input: {
  "url": "https://search.yahoo.com/search?p=%22Companies+Registration+Office+and+Fees+Rules%22+%22Rule+10%22",
  "max_length": 16000
}
Tool execution failed: Error: Failed to fetch https://search.yahoo.com/_bv/y?orig=%2Fsearch%3Fp%3D%2522Companies%2BRegistration%2BOffice%2Band%2BFees%2BRules%2522%2B%2522Rule%2B10%2522&_bvc=5.a767d1400cbaf3ee8a87bfa8cb394298d40959de980634e20155bdb68d81438d - status code 500

Fetching [https://search.yahoo.com/search?p=site%3Amca.gov.in+%22Corporate+Identity+Num...](https://search.yahoo.com/search?p=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%22State+Code%22)
Completed with input: {
  "url": "https://search.yahoo.com/search?p=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%22State+Code%22",
  "max_length": 16000
}
Tool execution failed: Error: Failed to fetch https://search.yahoo.com/_bv/y?orig=%2Fsearch%3Fp%3Dsite%253Amca.gov.in%2B%2522Corporate%2BIdentity%2BNumber%2522%2B%2522State%2BCode%2522&_bvc=5.d75c8e2aba7cf9401b9dcdcc4b05dc50464c4e098020f6f096a4fb9e467cf8af - status code 500

Fetching [https://search.yahoo.com/search?p=%22Companies+Registration+Office+and+Fees+R...](https://search.yahoo.com/search?p=%22Companies+Registration+Office+and+Fees+Rules+2014%22+%22Corporate+Identity+Number%22)
Completed with input: {
  "url": "https://search.yahoo.com/search?p=%22Companies+Registration+Office+and+Fees+Rules+2014%22+%22Corporate+Identity+Number%22",
  "max_length": 16000
}
Tool execution failed: Error: Failed to fetch https://search.yahoo.com/_bv/y?orig=%2Fsearch%3Fp%3D%2522Companies%2BRegistration%2BOffice%2Band%2BFees%2BRules%2B2014%2522%2B%2522Corporate%2BIdentity%2BNumber%2522&_bvc=5.677265f7a1e9925a2da1a078c80af1e80dca7cd13f725421762b0ba06c1da4d7 - status code 500

Fetching [https://www.mojeek.com/search?q=site%3Amca.gov.in+%22LLPIN%22+%22AAA-3273%22](https://www.mojeek.com/search?q=site%3Amca.gov.in+%22LLPIN%22+%22AAA-3273%22)
Completed with input: {
  "url": "https://www.mojeek.com/search?q=site%3Amca.gov.in+%22LLPIN%22+%22AAA-3273%22",
  "max_length": 16000
}
Tool execution failed: Error: Failed to fetch https://www.mojeek.com/search?q=site%3Amca.gov.in+%22LLPIN%22+%22AAA-3273%22 - status code 403

Fetching [https://www.mojeek.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Numbe...](https://www.mojeek.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%22six-digit%22)
Completed with input: {
  "url": "https://www.mojeek.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%22six-digit%22",
  "max_length": 16000
}
Tool execution failed: Error: Failed to fetch https://www.mojeek.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%22six-digit%22 - status code 403

Fetching [https://www.mojeek.com/search?q=%22Companies+Registration+Office+and+Fees+Rul...](https://www.mojeek.com/search?q=%22Companies+Registration+Office+and+Fees+Rules+2014%22+%22Corporate+Identity+Number%22)
Completed with input: {
  "url": "https://www.mojeek.com/search?q=%22Companies+Registration+Office+and+Fees+Rules+2014%22+%22Corporate+Identity+Number%22",
  "max_length": 16000
}
Tool execution failed: Error: Failed to fetch https://www.mojeek.com/search?q=%22Companies+Registration+Office+and+Fees+Rules+2014%22+%22Corporate+Identity+Number%22 - status code 403

Fetched [https://www.bing.com/search?q=%22Verify+CIN+on+MCA.gov.in%22](https://www.bing.com/search?q=%22Verify+CIN+on+MCA.gov.in%22)
Completed with input: {
  "url": "https://www.bing.com/search?q=%22Verify+CIN+on+MCA.gov.in%22",
  "max_length": 12000
}

Ran terminal command: $urls=@('https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014.pdf','https://www.mca.gov.in/mcafoportal/findCIN.do','https://www.mca.gov.in/mcafoportal/findLLPIN.do','https://www.mca.gov.in/Ministry/pdf/List_of_LLPs-2011.pdf','https://www.mca.gov.in/Ministry/pdf/llpreg_2012.pdf','https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html'); foreach($url in $urls){ Write-Output ('URL=' + $url); curl.exe -sSL -o NUL -w 'HTTP=%{http_code} FINAL=%{url_effective}\n' -A 'Mozilla/5.0' $url }

Ran terminal command: npm ls --depth=0; Write-Output 'PRETTIER'; npm ls prettier

# Milestone 2 — Phase 1 Report

## 1. Repository Audit

### Current Git state

- Repository root: `C:\Users\SOHAM SANIKA\OneDrive\Desktop\RegiLens`
- Git initialized.
- Current branch: `master`
- Commits: none
- Status: all project files are untracked.
- `node_modules` and `dist` are ignored.

### Relevant current files

- [package.json]()
- [tsconfig.app.json]()
- [tsconfig.node.json]()
- [vitest.config.ts]()
- [src/domain/types.ts]()
- [src/input/parse-identifiers.ts]()
- [src/results/orchestrate-identifiers.ts]()
- [src/cin/cin-types.ts]()
- [src/llpin/llpin-types.ts]()

### Configuration findings

- React 19.3.1
- Vite 8.4.6
- TypeScript 5.9.3
- Vitest 5.1.2
- ESLint 10.17.0
- Prettier 3.10.3
- `tsconfig.app.json` enables:
  - `strict`
  - `noUncheckedIndexedAccess`
  - `exactOptionalPropertyTypes`
- `vitest.config.ts` runs `tests/**/*.test.ts` in a Node environment.

### Current discrepancy

[package.json]() contains two `prettier` keys:

```json
"prettier": "^3.8.1",
"prettier": "^3.10.3"
```

JSON parsers use the final value, and `npm ls prettier` confirms `3.10.3`. This is a manifest defect but does not currently affect installed behavior.

### Existing implementation

- The parser is pure and independently testable.
- It preserves original values and line numbers.
- It trims whitespace, uppercases alphabetic characters, ignores blank lines, and marks normalized duplicates.
- CIN/LLPIN modules contain contracts only.
- There is no classifier implementation.
- There is no CIN or LLPIN validation implementation.
- The orchestrator delegates to injected validators.
- Existing `ValidationStatus` uses `VALID`, which may be interpreted as registration validity. A future status name should explicitly say `STRUCTURALLY_VALID`.

---

## 2. Baseline Test Audit

Command executed:

```powershell
npm run test -- --reporter=verbose
```

### Exact test results

| Test file | Individual test | Result |
|---|---|---|
| `tests/input/parse-identifiers.test.ts` | `returns an empty result for empty input` | Passed |
| `tests/input/parse-identifiers.test.ts` | `returns an empty result for whitespace-only input` | Passed |
| `tests/input/parse-identifiers.test.ts` | `preserves a single original value and line number` | Passed |
| `tests/input/parse-identifiers.test.ts` | `parses multiple identifiers` | Passed |
| `tests/input/parse-identifiers.test.ts` | `ignores blank lines without renumbering later entries` | Passed |
| `tests/input/parse-identifiers.test.ts` | `trims surrounding whitespace and normalizes letters to uppercase` | Passed |
| `tests/input/parse-identifiers.test.ts` | `marks normalized duplicates and retains their source lines` | Passed |
| `tests/input/parse-identifiers.test.ts` | `preserves original line numbers for mixed input` | Passed |
| `tests/results/orchestrate-identifiers.test.ts` | `uses the selected validator contract without implementing format rules` | Passed |

Totals:

- Test files: **2 passed, 0 failed**
- Tests: **9 passed, 0 failed**
- Duration: **396 ms**

### Coverage gaps

No existing tests cover:

- CIN structural validation.
- LLPIN structural validation.
- Classifier behavior.
- Valid CIN or LLPIN examples.
- Incorrect lengths.
- Invalid character positions.
- Unsupported codes.
- Incorporation-year boundaries.
- Mapping validity.
- Checksum behavior.
- FLLPIN handling.
- Unknown-format orchestration.
- Valid or unsupported orchestration results.
- Large input batches.
- CRLF-only input.
- Duplicate handling within orchestration.
- Registration/status wording.

---

## 3. Official Source Access

Direct MCA retrieval was attempted for:

- CIN Rules PDF
- MCA Find CIN
- MCA Find LLPIN
- MCA LLP registration lists
- MCA Master Data Services

Every direct request returned HTTP 403.

The official search-index evidence below was consulted, but it is not a substitute for direct rule-text capture.

---

## 4. Verified CIN Evidence

### CIN Rules source

Source:

- **Companies (Registration Offices and Fees) Rules, 2014**
- [Official MCA PDF](https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014.pdf)

Access result:

- HTTP 403
- Exact Rule 10 text could not be captured.

No CIN rule should currently be treated as officially verified solely from a third-party explanation.

### CIN rule assessment

| Rule investigated | Official evidence | Interpretation | Confidence |
|---|---|---|---|
| Total length | Official MCA example `U51101DL2007PTC157336` from `llpreg_2005.pdf` is 21 characters | Candidate pattern is 21 characters | **Inferred** |
| Character positions | Example segments: `U`, `51101`, `DL`, `2007`, `PTC`, `157336` | Candidate structure: `[L/U][5 digits][2 letters][4 digits][3 letters][6 digits]` | **Inferred** |
| Listing status | Official rule text unavailable; official example shows `U` | `U` is observed, but `L/U` meaning and allowed values remain unresolved | **Unresolved** |
| Industry/activity code | No official code table captured | Five-digit segment observed, but mapping is unresolved | **Unresolved** |
| State/ROC code | No official state-code table captured | `DL` observed in an official example; mapping is unresolved | **Unresolved** |
| Incorporation year | Official example contains `2007` | Four-digit year segment observed; allowed range and historical limitations unresolved | **Inferred** |
| Company classification | Official example contains `PTC` | `PTC` is observed; meaning and complete allowed-code table unresolved | **Inferred** |
| Registration number | MCA Find CIN search-index evidence says “Please enter a valid 6-digit Registration No” | Six-digit registration-number field is evidenced | **Confirmed** |
| Checksum/additional rule | No official source establishes one | Do not implement checksum logic | **Unresolved** |
| MCA registration proof | MCA Find CIN service exists | Structural validity does not prove current registration or active status | **Confirmed boundary** |

### Official example sources

- [MCA `llpreg_2005.pdf`](https://www.mca.gov.in/Ministry/pdf/llpreg_2005.pdf)
  - Official search-index evidence: `U51101DL2007PTC157336`
- [MCA `CompanyListA_F.pdf`](https://www.mca.gov.in/LLP/dca/EES_Companies_List/CompanyListA_F.pdf)
  - Official search-index evidence: `U74994MH2006PTC160666`

These examples verify observed formatting only. They do not verify current registration or active status.

### CIN implementation implication

The implementation should not yet hardcode:

- State names or codes.
- Industry/activity meanings.
- Company classification meanings.
- Year ranges.
- Checksum calculations.
- Registration-number range rules.

---

## 5. Verified LLPIN Evidence

### Official examples

Official MCA registration-list search-index evidence includes:

- `AAA-3273`
- `AAA-7599`
- `AAB-9711`
- `AAA-0025`
- `AAM-3674`
- `AAC-1289`

Relevant official source URLs:

- [MCA `List_of_LLPs-2011.pdf`](https://www.mca.gov.in/Ministry/pdf/List_of_LLPs-2011.pdf)
- [MCA `llpreg_2012.pdf`](https://www.mca.gov.in/Ministry/pdf/llpreg_2012.pdf)
- [MCA `List_of_LLPs_2014.pdf`](https://www.mca.gov.in/Ministry/pdf/List_of_LLPs_2014.pdf)
- [MCA Kerala LLP list](https://www.mca.gov.in/Ministry/pdf/ListLLProcKerala_11062018.pdf)
- [MCA 154 LLP list](https://www.mca.gov.in/Ministry/pdf/List_154LLPs_09092020.PDF)

### LLPIN rule assessment

| Rule investigated | Official evidence | Interpretation | Confidence |
|---|---|---|---|
| Display pattern | Official MCA lists contain `AAA-3273`, `AAA-7599`, and `AAB-9711` | Three uppercase letters, hyphen, four digits | **Confirmed observation** |
| Display length | Examples are eight characters including the hyphen | Exact displayed length is 8 | **Confirmed observation** |
| Alphanumeric length | Three letters plus four digits | Seven characters excluding separator | **Inferred** |
| Separator mandatory | Official examples consistently show a hyphen | Mandatory separator is not established by rule text | **Unresolved** |
| Three-letter series meaning | No official mapping captured | Do not assign meaning | **Unresolved** |
| Four-digit number meaning | Official lists show four-digit values | Treat as registration-number segment, but exact range rules unresolved | **Inferred** |
| Historical handling | No official historical-format rule captured | Do not assume a format transition | **Unresolved** |
| Foreign LLP handling | MCA Master Data search-index evidence includes `LLPIN/FLLPIN` | FLLPIN is a separate identifier category | **Confirmed category distinction** |
| FLLPIN pattern | No official FLLPIN format captured | Do not process it as LLPIN | **Unresolved** |
| Checksum | No official source establishes one | Do not implement checksum logic | **Unresolved** |
| MCA registration proof | MCA Find LLPIN service exists | Structural validity does not prove current registration or active status | **Confirmed boundary** |

### Official source for separate FLLPIN

- [MCA Master Data Services](https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html)
- Search-index evidence: `Search Company/LLP name, CIN/FCRN/LLPIN/FLLPIN`

The exact FLLPIN format remains unresolved.

---

## 6. Unresolved Rules and Implementation Implications

### Unresolved CIN rules

- Official state/ROC mapping.
- Official industry/activity code mapping.
- Official company-classification mapping.
- Valid incorporation-year range.
- Historical format changes.
- Allowed combinations.
- Registration-number range and zero-padding rules.
- Checksum or hidden validation.
- Exact `L/U` semantics.

Implementation implication:

- Do not expose code meanings or labels until official tables are captured.
- Keep mapping validation separate from structural validation.
- Unknown codes should be reported as “unrecognized/unverified”, not “invalid”.

### Unresolved LLPIN rules

- Whether the separator is mandatory in accepted MCA data.
- Whether hyphenless input should be normalized.
- Meaning of the three-letter series.
- Exact FLLPIN format.
- Historical format changes.
- Any checksum or hidden validation.

Implementation implication:

- Do not silently accept hyphenless LLPINs.
- Do not infer series meaning.
- Classify FLLPIN as unsupported or separate, not LLPIN.

---

## 7. Recommended Validation Boundaries

The next implementation should distinguish three separate concepts:

1. **Structural validity**
   - Character length and position types only.
2. **Recognized code/mapping validity**
   - State, industry, classification, and series mappings.
   - This should be separate from structural validity.
3. **MCA registration/active status**
   - Requires a live MCA integration.
   - It is outside the current scope.

Recommended status vocabulary:

- `STRUCTURALLY_VALID`
- `STRUCTURALLY_INVALID`
- `UNSUPPORTED_CODE`
- `UNKNOWN_FORMAT`
- `MCA_STATUS_NOT_CHECKED`

Avoid using `VALID` where it could imply MCA registration.

---

## 8. Proposed Test Cases for the Next Phase

### Verified official examples

| Identifier | Source | Use |
|---|---|---|
| `U51101DL2007PTC157336` | Official MCA `llpreg_2005.pdf` | CIN format example |
| `AAA-3273` | Official MCA list | LLPIN format example |
| `AAA-7599` | Official MCA list | LLPIN format example |
| `AAB-9711` | Official MCA list | LLPIN format example |
| `AAA-0025` | Official MCA list | LLPIN leading-zero example |
| `AAM-3674` | Official MCA list | LLPIN format example |

These examples verify formatting only.

### Candidate structural tests requiring approval

- CIN incorrect length.
- CIN invalid listing-status character.
- CIN invalid digit/letter positions.
- CIN unsupported state code.
- CIN unsupported classification code.
- CIN unsupported industry code.
- CIN invalid year-position characters.
- LLPIN incorrect displayed length.
- LLPIN missing or misplaced separator.
- LLPIN invalid letter/digit positions.
- LLPIN lowercase normalization.
- LLPIN hyphenless input.
- FLLPIN handling.
- Duplicate normalized identifiers.
- Very large input batches.
- Mixed valid/invalid input.

The expected outputs for unsupported codes, year ranges, and separator handling must remain unresolved until official evidence is captured.

---

## 9. AI Work Record

No `ai-chats` directory exists in the current repository.

No genuine conversation export was found.

To preserve the genuine work record:

1. Open the Copilot conversation UI.
2. Use its genuine Export/Share or download action.
3. Save the resulting export under a new `ai-chats/` directory.
4. Do not reconstruct or summarize the conversation into a fabricated export.

No repository file was changed during this audit.

User: # RegiLens — Milestone 2, Phase 2: Core Validation Engine
Phase 1 repository audit and baseline test audit are complete.

Implement the core validation engine using the findings below. Prioritize correctness, clear error handling, maintainability, and test coverage. Do not work on visual polish.

## 1. Evidence and validation boundaries
Use the following boundaries:

### CIN
The available official MCA examples support an observed 21-character structure:

`U51101DL2007PTC157336`

The candidate field layout is:

- Position 1: one alphabetic character.
- Positions 2–6: five digits.
- Positions 7–8: two alphabetic characters.
- Positions 9–12: four digits.
- Positions 13–15: three alphabetic characters.
- Positions 16–21: six digits.
Important:

- Treat this as an observed format, not proof that every possible character combination is officially permitted.
- Do not invent a complete allowed listing-status, state, industry, or company-classification table.
- Extract the fields without pretending that their meanings or mappings are verified.
- Do not impose an incorporation-year range without evidence.
- Do not invent a checksum.

### LLPIN
Official MCA examples include:

- `AAA-3273`
- `AAA-7599`
- `AAB-9711`
- `AAA-0025`
- `AAM-3674`
Implement the observed displayed pattern: three uppercase letters, a hyphen, and four digits.

Do not silently accept hyphenless values because separator normalization has not been established.

Do not infer the meaning of the letter series or numeric segment.

Treat FLLPIN as a separate, unsupported identifier category until its format is verified.

## 2. Validation architecture
Inspect existing contracts and adapt them where necessary.

Implement pure, independently testable functions for:

- Identifier type detection.
- CIN structural validation.
- LLPIN structural validation.
- CIN field extraction.
- Batch validation orchestration.
- Specific error reporting.
Use strict TypeScript and existing project conventions.

Use discriminated unions where appropriate. Avoid `any`, unnecessary dependencies, duplicated logic, and hidden side effects.

Keep validation separate from field decoding and mapping recognition.

## 3. Result semantics
Do not use a generic `VALID` status that implies the identifier exists in MCA.

Use clear statuses such as:

- `STRUCTURALLY_VALID`
- `STRUCTURALLY_INVALID`
- `UNSUPPORTED_FORMAT`
- `UNKNOWN_IDENTIFIER_TYPE`
For structurally valid CINs, expose the extracted raw fields:

- Listing marker.
- Industry/activity code.
- State/ROC code.
- Incorporation year.
- Company classification.
- Registration number.
For now, display unverified code meanings as unverified. Do not invent names or descriptions.

Clearly communicate that MCA registration and active status have not been checked.

## 4. Error handling
Return specific, actionable errors.

Examples:

- Incorrect identifier length.
- Invalid character at a specific field.
- Missing or misplaced LLPIN separator.
- Unsupported identifier format.
Do not report an unknown mapping as an invalid identifier.

Preserve original input and source line numbers through the validation pipeline.

Ensure one invalid identifier does not prevent other identifiers in a batch from being processed.

## 5. Test implementation
Add comprehensive unit tests for:

### CIN

- Official format examples.
- Incorrect lengths.
- Invalid character types at each field.
- Lowercase normalization.
- Whitespace handling.
- Field extraction.
- Four-digit year extraction without unsupported range assumptions.
- Unknown/unverified mappings.
- No checksum assumption.

### LLPIN

- All available official examples.
- Incorrect lengths.
- Missing and misplaced separators.
- Invalid letter and digit positions.
- Lowercase normalization.
- Leading-zero numeric segments.
- Hyphenless input must follow the explicitly documented unsupported policy.

### Integration

- Mixed CIN and LLPIN batches.
- Invalid identifiers mixed with valid-format identifiers.
- Duplicate normalized inputs.
- Empty input.
- Large input batches.
- Preservation of original line numbers.
Do not label test fixtures as verified registration records. Official examples establish observed formats only.

## 6. Code quality and checks
After implementation, run:

1. `npm run format:check`
2. `npm run typecheck`
3. `npm run lint`
4. `npm run test -- --reporter=verbose`
5. `npm run build`
Fix issues introduced by this milestone. Do not hide or suppress lint/type errors.

Also inspect the duplicate `prettier` entry reported in `package.json`. Correct it only if confirmed in the current file, and report the change.

## 7. AI conversation records
Do not fabricate or reconstruct conversation exports.

If the genuine export is not available through the tool, leave it untouched and tell me how to save the original conversation through the relevant AI tool.

## 8. Final report
Report:

- Architecture and implementation decisions.
- Exact validation behavior.
- Confirmed versus unverified rules.
- Files created and modified.
- Exact individual test names and outcomes.
- Test totals.
- Results of all five quality checks.
- Known limitations.
- Git status.
Do not commit, deploy, or make unrelated UI changes.

Work incrementally. Inspect existing code before modifying it. Preserve working functionality and avoid broad rewrites.

Copilot: I’ll now implement the pure classifier, validators, decoder, and typed batch orchestration, while preserving the parser and existing UI behavior.

Edit [](), [](), [](), [](), [](), [](), [](), [](), []()

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\src\\llpin\\validate-llpin.ts"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\src\\cin\\validate-cin.ts"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\src\\domain\\types.ts"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\src\\results\\orchestrate-identifiers.ts"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\package.json"
}

Edit [](), [](), [](), [](), [](), [](), []()

Edit [](), []()

Ran terminal command: npm run format

Ran terminal command: npm run typecheck

Edit [](), []()

Ran terminal command: npm run typecheck

Ran terminal command: npm run test -- --reporter=verbose

Edit []()

Ran terminal command: npm run test -- --reporter=verbose

The engine tests now pass. I’ll run the five required quality checks from the final source state and inspect the resulting Git status.

Ran terminal command: npm run format:check

Ran terminal command: npm run test -- --reporter=verbose

Ran terminal command: npm run typecheck

Ran terminal command: npm run build

Ran terminal command: npm run lint

Ran terminal command: npm run format

Ran terminal command: npm run format:check

Ran terminal command: npm run test -- --reporter=verbose

Ran terminal command: npm run typecheck

Ran terminal command: npm run build

Ran terminal command: npm run lint

Ran terminal command: git status --short --branch; Write-Output 'UNTRACKED_FILES'; git ls-files --others --exclude-standard | Sort-Object

Ran terminal command: npm ls prettier

Search for `"prettier"`

Find files matching `ai-chats/**/*`

Edit [](), []()

Ran terminal command: npm run format

Ran terminal command: npm run format:check

Ran terminal command: npm run test -- --reporter=verbose

Ran terminal command: npm run typecheck

Ran terminal command: npm run build

Ran terminal command: npm run lint

Ran terminal command: git status --short --branch; git ls-files --others --exclude-standard | Sort-Object

# Milestone 2 — Phase 2 Report

## Implementation Summary

Implemented the core validation engine without UI or visual changes.

### Architecture

- Pure identifier-type classifier.
- Pure CIN structural validator.
- Pure CIN field decoder.
- Pure LLPIN structural validator.
- Typed batch orchestration.
- Discriminated validation statuses and errors.
- Existing parser remains responsible only for normalization and line preservation.

### Validation statuses

- `STRUCTURALLY_VALID`
- `STRUCTURALLY_INVALID`
- `UNSUPPORTED_FORMAT`
- `UNKNOWN_IDENTIFIER_TYPE`

`STRUCTURALLY_VALID` does not imply MCA registration or active status.

### CIN behavior

Observed format:

```text
U51101DL2007PTC157336
```

Validated character layout:

```text
[A-Z][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}
```

- Position 1 is alphabetic.
- No `L/U` restriction is imposed.
- No incorporation-year range is imposed.
- No checksum logic is implemented.
- Raw fields are extracted without assigning code meanings.
- `mappingStatus` is always `UNVERIFIED`.
- Unknown mappings are not treated as invalid identifiers.

### LLPIN behavior

Observed displayed pattern:

```text
AAA-3273
```

- Exactly three letters.
- Exactly one hyphen at position 4.
- Exactly four digits.
- Leading zeros are accepted.
- Hyphenless values return `UNSUPPORTED_FORMAT` with `MISSING_SEPARATOR`.
- Misplaced separators return `STRUCTURALLY_INVALID` with `INVALID_SEPARATOR`.
- Letter series and numeric segment meanings remain unverified.

### FLLPIN handling

- `FLLPIN` is represented as a distinct identifier type.
- The orchestrator supports an injected `FLLPIN` classification and returns `UNSUPPORTED_FORMAT`.
- No FLLPIN format detection is implemented because its format remains unverified.

## Files Created

### Source

- [src/input/classify-identifier-type.ts]()
- [src/cin/decode-cin.ts]()
- [src/cin/validate-cin.ts]()
- [src/llpin/validate-llpin.ts]()

### Tests

- [tests/input/classify-identifier-type.test.ts]()
- [tests/cin/validate-cin.test.ts]()
- [tests/llpin/validate-llpin.test.ts]()
- [tests/results/batch-validation.test.ts]()

## Files Modified

- [package.json]()
  - Removed the duplicate `prettier` entry.
  - Confirmed resolved version: `prettier@3.10.3`.
- [src/domain/types.ts]()
- [src/cin/cin-types.ts]()
- [src/llpin/llpin-types.ts]()
- [src/results/orchestrate-identifiers.ts]()
- [tests/results/orchestrate-identifiers.test.ts]()

No UI files were changed.

## Exact Test Outcomes

### `tests/input/parse-identifiers.test.ts`

- `returns an empty result for empty input` — Passed
- `returns an empty result for whitespace-only input` — Passed
- `preserves a single original value and line number` — Passed
- `parses multiple identifiers` — Passed
- `ignores blank lines without renumbering later entries` — Passed
- `trims surrounding whitespace and normalizes letters to uppercase` — Passed
- `marks normalized duplicates and retains their source lines` — Passed
- `preserves original line numbers for mixed input` — Passed

### `tests/input/classify-identifier-type.test.ts`

- `classifies a 21-character CIN candidate` — Passed
- `classifies an incorrect-length CIN candidate` — Passed
- `classifies an observed LLPIN pattern` — Passed
- `classifies a hyphenless candidate as LLPIN for explicit unsupported handling` — Passed
- `classifies a misplaced-separator candidate as LLPIN` — Passed
- `returns UNKNOWN for an unsupported format` — Passed

### `tests/cin/validate-cin.test.ts`

- `accepts the observed official format example` — Passed
- `rejects 20-character input with an incorrect length` — Passed
- `rejects 22-character input with an incorrect length` — Passed
- `reports an invalid character in the listing marker field` — Passed
- `reports an invalid character in the industry/activity code field` — Passed
- `reports an invalid character in the state/ROC code field` — Passed
- `reports an invalid character in the incorporation year field` — Passed
- `reports an invalid character in the company classification field` — Passed
- `reports an invalid character in the registration number field` — Passed
- `normalizes lowercase and surrounding whitespace through the parser` — Passed
- `extracts raw fields without assigning code meanings` — Passed
- `extracts a four-digit year without imposing a year range` — Passed
- `marks unknown mappings as unverified instead of invalid` — Passed
- `does not assume a checksum` — Passed

### `tests/llpin/validate-llpin.test.ts`

- `accepts the observed official example AAA-3273` — Passed
- `accepts the observed official example AAA-7599` — Passed
- `accepts the observed official example AAB-9711` — Passed
- `accepts the observed official example AAA-0025` — Passed
- `accepts the observed official example AAM-3674` — Passed
- `rejects short input with an incorrect length` — Passed
- `rejects long input with an incorrect length` — Passed
- `reports a missing separator for a hyphenless value` — Passed
- `reports a misplaced separator` — Passed
- `reports invalid letter positions` — Passed
- `reports invalid digit positions` — Passed
- `normalizes lowercase and surrounding whitespace through the parser` — Passed
- `accepts a leading-zero numeric segment` — Passed
- `does not silently accept hyphenless input` — Passed

### `tests/results/orchestrate-identifiers.test.ts`

- `uses the selected validator contract without implementing format rules` — Passed
- `returns an unsupported format result for FLLPIN` — Passed

### `tests/results/batch-validation.test.ts`

- `validates mixed CIN and LLPIN batches` — Passed
- `continues after invalid identifiers` — Passed
- `preserves duplicate traceability and original line numbers` — Passed
- `returns no results for empty input` — Passed
- `validates a large batch without losing entries` — Passed
- `preserves original line numbers in mixed input` — Passed

**Total:** 6 test files, 50 tests passed, 0 failed.

## Quality Checks

| Check | Result |
|---|---|
| `npm run format:check` | Passed — all files match Prettier style |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed |
| `npm run test -- --reporter=verbose` | Passed — 50/50 tests |
| `npm run build` | Passed — Vite production build succeeded |

An initial formatting check found one test-file style issue. It was fixed with Prettier, and the final formatting check passed.

## Git Status

- Branch: `master`
- Commits: none
- Status: all project files remain untracked.
- No commit or deployment was performed.

## Known Limitations

- Official code mappings are still not available.
- FLLPIN format detection remains unavailable.
- No live MCA registration or active-status check exists.
- Structural validity does not prove MCA registration.
- No checksum or incorporation-year range is assumed.
- The classifier uses candidate heuristics for invalid-length CINs and LLPIN-like input.

## AI Conversation Records

No `ai-chats` directory exists. No genuine export was fabricated or reconstructed.

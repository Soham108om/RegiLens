# Milestone 0 — Repository Discovery, Requirements and Research; Milestone 1 — Project Foundation

> Conversation record segment from the supplied RegiLens Copilot Chat transcript. Original transcript lines: 1–1510.

---

User: # RegiLens — Milestone 0: Repository Discovery, Requirements Analysis & Technical Research

## Project Context
We are building **RegiLens — CIN & LLPIN Intelligence Checker**, a professional web application for the FileSure AI Builder Internship take-home challenge.

The objective is to build a responsive application that accepts multiple Indian Corporate Identity Numbers (CINs) and Limited Liability Partnership Identification Numbers (LLPINs), one per line, and returns structured validation and decoding results.

The application must identify:

- Whether the identifier is structurally valid.
- Whether it represents a company or LLP.
- Listed or unlisted status, where applicable.
- State.
- Year of incorporation.
- Company type.
- Specific reasons for invalid identifiers.
Important: Structural validity must not be represented as proof of current MCA registration or active company status. We are not assuming access to a live MCA verification API.

## Evaluation Criteria
FileSure evaluates the submission using:

1. AI steering — 35 points.
2. System architecture — 20 points.
3. Functionality — 20 points.
4. Presentation — 15 points.
5. Design — 10 points.
All technical decisions must support these criteria.

## Your Current Task: Research and Planning Only
This is Milestone 0.

**Do not create, modify, delete, rename, install or configure any files. Do not write implementation code.**

First, inspect the existing repository and understand its current state.

### Phase 1: Repository Discovery
Inspect:

- Current working directory and repository status.
- Existing folder and file structure.
- Current Git branch and recent commit.
- Existing framework and dependencies.
- Available scripts.
- Existing linting, formatting and TypeScript configuration.
- Existing testing infrastructure.
- Existing application entry points, if present.
Do not assume the repository is empty.

Report the current architecture and identify any existing components or conventions that should be preserved.

### Phase 2: Technical Research
Research the official or authoritative specifications for Indian CIN and LLPIN formats.

For CIN, investigate:

- Exact character length and structure.
- Listing-status character.
- Industry/activity code.
- State code.
- Incorporation year.
- Company classification code.
- Registration number.
- Allowed values and meaningful combinations.
For LLPIN, investigate:

- Exact identifier format.
- Character positions and meaning, where documented.
- Valid character restrictions.
- Known structural validation requirements.
Use authoritative sources, prioritising MCA documentation and official government publications.

Do not invent rules, state mappings, company classifications or validation conditions.

For every important rule, record:

- The rule.
- Its source.
- Whether it is explicitly documented or inferred.
- Any uncertainty or limitation.
If reliable documentation cannot establish a rule, explicitly flag it instead of guessing.

### Phase 3: Functional Requirements
Prepare a detailed functional requirements document covering:

1. Single identifier input.
2. Multiple identifiers separated by new lines.
3. CIN and LLPIN classification.
4. Structural validation.
5. Information extraction.
6. Specific error messages.
7. Duplicate handling.
8. Whitespace and lowercase handling.
9. Empty input.
10. Invalid characters.
11. Unsupported codes.
12. Large input lists.
13. Mixed valid and invalid entries.
Separate confirmed requirements from proposed enhancements.

### Phase 4: Architecture Proposal
Propose a maintainable frontend architecture.

Consider separating:

- Input parsing.
- CIN validation.
- LLPIN validation.
- Shared validation interfaces.
- Decoding and mapping data.
- Result presentation.
- Error handling.
- Automated tests.
Evaluate whether a backend is actually necessary. Prefer a lightweight client-side implementation if the requirements can be satisfied reliably without a backend.

Do not introduce unnecessary dependencies or architectural complexity.

### Phase 5: Testing Strategy
Prepare a test strategy that covers:

- Valid CIN examples.
- Invalid CIN examples.
- Valid LLPIN examples.
- Invalid LLPIN examples.
- Boundary conditions.
- Incorrect lengths.
- Unsupported characters.
- Unsupported codes.
- Duplicate identifiers.
- Very large input batches.
- Empty and whitespace-only input.
Do not invent expected outputs. Clearly distinguish verified test cases from cases requiring further research.

### Phase 6: Evaluation Mapping
Create a concise table showing how the proposed architecture and development process will address all five FileSure evaluation categories.

Pay particular attention to AI steering:

- How assumptions will be checked.
- How generated code will be reviewed.
- How incorrect AI output will be detected.
- How tests will independently verify behaviour.
- How genuine AI conversations will be preserved for submission.

## Expected Deliverables
Return a structured report containing:

1. Repository inspection findings.
2. CIN technical specification with sources.
3. LLPIN technical specification with sources.
4. Confirmed and unresolved validation rules.
5. Functional requirements.
6. Proposed architecture and folder structure.
7. Testing strategy.
8. Evaluation mapping.
9. Technical risks and recommended mitigations.
10. A short, ordered implementation plan for Milestone 1.

## Engineering Standards
Throughout this project:

- Use TypeScript strictness where applicable.
- Follow separation of concerns.
- Prefer small, reusable and testable modules.
- Avoid duplicated business logic.
- Avoid unnecessary abstractions.
- Never trust unverified AI-generated technical claims.
- Do not use hardcoded assumptions without documented justification.
- Consider performance, accessibility, responsiveness and maintainability.
- Keep implementation decisions proportionate to the project scope.

## Final Instruction
This milestone is strictly an inspection, research and planning exercise.

Do not implement anything yet.

At the end, report exactly what you inspected, which sources you consulted, what remains uncertain, and what you recommend doing next.

Wait for approval before making any changes.

Copilot: I’ll inspect the workspace without changing it, then consult authoritative MCA/government sources and compile the milestone report.

Search for `"(scripts|dependencies|devDependencies|engines|packageManager)"`

Find files matching `**/{package.json,pnpm-lock.yaml,yarn.lock,package-lock.json,tsconfig*.json,vi...`

Ran terminal command: $ErrorActionPreference='Stop'; Write-Output 'WORKING_DIRECTORY'; (Get-Location).Path; Write-Output 'TOP_LEVEL'; Get-ChildItem -Force | Select-Object Mode,Length,LastWriteTime,Name | Format-Table -AutoSize; Write-Output 'GIT_STATUS'; git rev-parse --show-toplevel 2>$null; git status --short --branch 2>$null; git branch --show-current 2>$null; git log -1 --format='%H%n%an%n%ad%n%s' --date=iso-strict 2>$null

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens"
}

Ran terminal command: $ErrorActionPreference='SilentlyContinue'; Write-Output ('ITEM_COUNT=' + @(Get-ChildItem -Force).Count); Get-ChildItem -Force -Recurse -Depth 2 | Select-Object FullName,Mode,Length,LastWriteTime | Format-Table -AutoSize

Fetched [https://www.google.com/search?q=site%3Amca.gov.in+CIN+21+digit+format+LLPIN+f...](https://www.google.com/search?q=site%3Amca.gov.in+CIN+21+digit+format+LLPIN+format)
Completed with input: {
  "url": "https://www.google.com/search?q=site%3Amca.gov.in+CIN+21+digit+format+LLPIN+format",
  "max_length": 10000
}

Fetched [https://www.google.com/search?q=site%3Amca.gov.in+Corporate+Identity+Number+f...](https://www.google.com/search?q=site%3Amca.gov.in+Corporate+Identity+Number+format+state+code+company+classification)
Completed with input: {
  "url": "https://www.google.com/search?q=site%3Amca.gov.in+Corporate+Identity+Number+format+state+code+company+classification",
  "max_length": 10000
}

Fetched [https://www.google.com/search?q=site%3Amca.gov.in+LLPIN+format+LLP+Identifica...](https://www.google.com/search?q=site%3Amca.gov.in+LLPIN+format+LLP+Identification+Number)
Completed with input: {
  "url": "https://www.google.com/search?q=site%3Amca.gov.in+LLPIN+format+LLP+Identification+Number",
  "max_length": 10000
}

Fetched [https://www.bing.com/search?q=site%3Amca.gov.in+LLPIN+format+LLP+Identificati...](https://www.bing.com/search?q=site%3Amca.gov.in+LLPIN+format+LLP+Identification+Number)
Completed with input: {
  "url": "https://www.bing.com/search?q=site%3Amca.gov.in+LLPIN+format+LLP+Identification+Number",
  "max_length": 12000
}

Fetched [https://www.bing.com/search?q=site%3Agov.in+LLPIN+format+LLP+Identification+N...](https://www.bing.com/search?q=site%3Agov.in+LLPIN+format+LLP+Identification+Number)
Completed with input: {
  "url": "https://www.bing.com/search?q=site%3Agov.in+LLPIN+format+LLP+Identification+Number",
  "max_length": 12000
}

Fetched [https://www.bing.com/search?q=site%3Amca.gov.in+Corporate+Identity+Number+21+...](https://www.bing.com/search?q=site%3Amca.gov.in+Corporate+Identity+Number+21+digit+format)
Completed with input: {
  "url": "https://www.bing.com/search?q=site%3Amca.gov.in+Corporate+Identity+Number+21+digit+format",
  "max_length": 12000
}

Fetched [https://www.bing.com/search?q=%22LLPIN%22+%22AAA%22+%22seven%22+digits](https://www.bing.com/search?q=%22LLPIN%22+%22AAA%22+%22seven%22+digits)
Completed with input: {
  "url": "https://www.bing.com/search?q=%22LLPIN%22+%22AAA%22+%22seven%22+digits",
  "max_length": 10000
}

Fetched [https://www.bing.com/search?q=%22Corporate+Identity+Number%22+%22five+digits%...](https://www.bing.com/search?q=%22Corporate+Identity+Number%22+%22five+digits%22+%22three+letters%22)
Completed with input: {
  "url": "https://www.bing.com/search?q=%22Corporate+Identity+Number%22+%22five+digits%22+%22three+letters%22",
  "max_length": 10000
}

Fetched [https://www.bing.com/search?q=%22LLP+Identification+Number%22+%22seven+digits%22](https://www.bing.com/search?q=%22LLP+Identification+Number%22+%22seven+digits%22)
Completed with input: {
  "url": "https://www.bing.com/search?q=%22LLP+Identification+Number%22+%22seven+digits%22",
  "max_length": 10000
}

Fetching [https://www.mca.gov.in/content/mca/global/en/mca/llp-e-filling.html](https://www.mca.gov.in/content/mca/global/en/mca/llp-e-filling.html)
Completed with input: {
  "url": "https://www.mca.gov.in/content/mca/global/en/mca/llp-e-filling.html",
  "max_length": 20000
}
Tool execution failed: Error: Failed to fetch https://www.mca.gov.in/content/mca/global/en/mca/llp-e-filling.html - status code 403

Fetching [https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/company-llp-...](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/company-llp-name-search.html)
Completed with input: {
  "url": "https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/company-llp-name-search.html",
  "max_length": 20000
}
Tool execution failed: Error: Failed to fetch https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/company-llp-name-search.html - status code 403

Fetching [https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services.html](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services.html)
Completed with input: {
  "url": "https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services.html",
  "max_length": 20000
}
Tool execution failed: Error: Failed to fetch https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services.html - status code 403

Fetched [https://www.indiacode.nic.in/bitstream/123456789/2061/1/A2008-31.pdf](https://www.indiacode.nic.in/bitstream/123456789/2061/1/A2008-31.pdf)
Completed with input: {
  "url": "https://www.indiacode.nic.in/bitstream/123456789/2061/1/A2008-31.pdf",
  "max_length": 20000
}

Fetched [https://www.indiacode.nic.in/handle/123456789/2061](https://www.indiacode.nic.in/handle/123456789/2061)
Completed with input: {
  "url": "https://www.indiacode.nic.in/handle/123456789/2061",
  "max_length": 10000
}

Fetched [https://www.indiacode.nic.in/handle/123456789/2070](https://www.indiacode.nic.in/handle/123456789/2070)
Completed with input: {
  "url": "https://www.indiacode.nic.in/handle/123456789/2070",
  "max_length": 10000
}

Fetched [https://html.duckduckgo.com/html/?q=%22LLP+Identification+Number%22+%22seven+...](https://html.duckduckgo.com/html/?q=%22LLP+Identification+Number%22+%22seven+digits%22)
Completed with input: {
  "url": "https://html.duckduckgo.com/html/?q=%22LLP+Identification+Number%22+%22seven+digits%22",
  "max_length": 20000
}

Fetched [https://html.duckduckgo.com/html/?q=%22Corporate+Identity+Number%22+%22five+d...](https://html.duckduckgo.com/html/?q=%22Corporate+Identity+Number%22+%22five+digits%22+%22three+letters%22)
Completed with input: {
  "url": "https://html.duckduckgo.com/html/?q=%22Corporate+Identity+Number%22+%22five+digits%22+%22three+letters%22",
  "max_length": 20000
}

Fetched [https://html.duckduckgo.com/html/?q=site%3Aindiacode.gov.in+%22LLP+Identifica...](https://html.duckduckgo.com/html/?q=site%3Aindiacode.gov.in+%22LLP+Identification+Number%22)
Completed with input: {
  "url": "https://html.duckduckgo.com/html/?q=site%3Aindiacode.gov.in+%22LLP+Identification+Number%22",
  "max_length": 20000
}

Fetched [https://search.brave.com/search?q=%22Corporate+Identity+Number%22+%22five+dig...](https://search.brave.com/search?q=%22Corporate+Identity+Number%22+%22five+digits%22+%22three+letters%22&source=web)
Completed with input: {
  "url": "https://search.brave.com/search?q=%22Corporate+Identity+Number%22+%22five+digits%22+%22three+letters%22&source=web",
  "max_length": 20000
}

Fetched [https://search.brave.com/search?q=%22LLP+Identification+Number%22+%22seven+di...](https://search.brave.com/search?q=%22LLP+Identification+Number%22+%22seven+digits%22&source=web)
Completed with input: {
  "url": "https://search.brave.com/search?q=%22LLP+Identification+Number%22+%22seven+digits%22&source=web",
  "max_length": 20000
}

Fetched [https://search.brave.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Num...](https://search.brave.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+format&source=web)
Completed with input: {
  "url": "https://search.brave.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+format&source=web",
  "max_length": 20000
}

Fetching [https://search.brave.com/search?q=site%3Aindiacode.gov.in+%22Corporate+Identi...](https://search.brave.com/search?q=site%3Aindiacode.gov.in+%22Corporate+Identity+Number%22+%22three+letters%22&source=web)
Completed with input: {
  "url": "https://search.brave.com/search?q=site%3Aindiacode.gov.in+%22Corporate+Identity+Number%22+%22three+letters%22&source=web",
  "max_length": 12000
}
Tool execution failed: Error: Failed to fetch https://search.brave.com/search?q=site%3Aindiacode.gov.in+%22Corporate+Identity+Number%22+%22three+letters%22&source=web - status code 429

Fetching [https://search.brave.com/search?q=site%3Aindiacode.gov.in+%22Corporate+Identi...](https://search.brave.com/search?q=site%3Aindiacode.gov.in+%22Corporate+Identity+Number%22+%22six+digits%22&source=web)
Completed with input: {
  "url": "https://search.brave.com/search?q=site%3Aindiacode.gov.in+%22Corporate+Identity+Number%22+%22six+digits%22&source=web",
  "max_length": 12000
}
Tool execution failed: Error: Failed to fetch https://search.brave.com/search?q=site%3Aindiacode.gov.in+%22Corporate+Identity+Number%22+%22six+digits%22&source=web - status code 429

Fetched [https://search.brave.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Num...](https://search.brave.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%22six+digits%22&source=web)
Completed with input: {
  "url": "https://search.brave.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%22six+digits%22&source=web",
  "max_length": 12000
}

Fetching [https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014.pdf](https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014.pdf)
Completed with input: {
  "url": "https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014.pdf",
  "max_length": 20000
}
Tool execution failed: Error: Failed to fetch https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014.pdf - status code 403

Fetching [https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014_...](https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014_04042014.pdf)
Completed with input: {
  "url": "https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014_04042014.pdf",
  "max_length": 20000
}
Tool execution failed: Error: Failed to fetch https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014_04042014.pdf - status code 403

Fetching [https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014_...](https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014_31032014.pdf)
Completed with input: {
  "url": "https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014_31032014.pdf",
  "max_length": 20000
}
Tool execution failed: Error: Failed to fetch https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014_31032014.pdf - status code 403

Fetching [https://search.brave.com/search?q=%22Corporate+Identity+Number%22+%22Companie...](https://search.brave.com/search?q=%22Corporate+Identity+Number%22+%22Companies+\(Registration+Offices+and+Fees\)+Rules%22&source=web)
Completed with input: {
  "url": "https://search.brave.com/search?q=%22Corporate+Identity+Number%22+%22Companies+(Registration+Offices+and+Fees)+Rules%22&source=web",
  "max_length": 16000
}
Tool execution failed: Error: Failed to fetch https://search.brave.com/search?q=%22Corporate+Identity+Number%22+%22Companies+(Registration+Offices+and+Fees)+Rules%22&source=web - status code 429

Fetching [https://search.brave.com/search?q=site%3Amca.gov.in+state+code+CIN+MCA+state+...](https://search.brave.com/search?q=site%3Amca.gov.in+state+code+CIN+MCA+state+codes&source=web)
Completed with input: {
  "url": "https://search.brave.com/search?q=site%3Amca.gov.in+state+code+CIN+MCA+state+codes&source=web",
  "max_length": 12000
}
Tool execution failed: Error: Failed to fetch https://search.brave.com/search?q=site%3Amca.gov.in+state+code+CIN+MCA+state+codes&source=web - status code 429

Fetched [https://r.jina.ai/http://www.mca.gov.in/content/mca/global/en/mca/fo-llp-serv...](https://r.jina.ai/http://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/company-llp-name-search.html)
Completed with input: {
  "url": "https://r.jina.ai/http://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/company-llp-name-search.html",
  "max_length": 20000
}

Fetched [https://r.jina.ai/http://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOff...](https://r.jina.ai/http://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014.pdf)
Completed with input: {
  "url": "https://r.jina.ai/http://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014.pdf",
  "max_length": 20000
}

Fetched [https://r.jina.ai/http://www.mca.gov.in/content/mca/global/en/mca/llp-e-filli...](https://r.jina.ai/http://www.mca.gov.in/content/mca/global/en/mca/llp-e-filling.html)
Completed with input: {
  "url": "https://r.jina.ai/http://www.mca.gov.in/content/mca/global/en/mca/llp-e-filling.html",
  "max_length": 20000
}

Fetched [https://search.brave.com/search?q=site%3Amca.gov.in+%22AAA-%22+LLPIN&source=web](https://search.brave.com/search?q=site%3Amca.gov.in+%22AAA-%22+LLPIN&source=web)
Completed with input: {
  "url": "https://search.brave.com/search?q=site%3Amca.gov.in+%22AAA-%22+LLPIN&source=web",
  "max_length": 16000
}

Fetched [https://search.brave.com/search?q=site%3Amca.gov.in+LLPIN+%22three+letters%22...](https://search.brave.com/search?q=site%3Amca.gov.in+LLPIN+%22three+letters%22+%22four+digits%22&source=web)
Completed with input: {
  "url": "https://search.brave.com/search?q=site%3Amca.gov.in+LLPIN+%22three+letters%22+%22four+digits%22&source=web",
  "max_length": 12000
}

Fetched [https://search.brave.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Num...](https://search.brave.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%2221-character%22&source=web)
Completed with input: {
  "url": "https://search.brave.com/search?q=site%3Amca.gov.in+%22Corporate+Identity+Number%22+%2221-character%22&source=web",
  "max_length": 12000
}

Fetching [https://search.brave.com/search?q=site%3Amca.gov.in+%22State+Code%22+%22CIN%2...](https://search.brave.com/search?q=site%3Amca.gov.in+%22State+Code%22+%22CIN%22+%22DL%22&source=web)
Completed with input: {
  "url": "https://search.brave.com/search?q=site%3Amca.gov.in+%22State+Code%22+%22CIN%22+%22DL%22&source=web",
  "max_length": 12000
}
Tool execution failed: Error: Failed to fetch https://search.brave.com/search?q=site%3Amca.gov.in+%22State+Code%22+%22CIN%22+%22DL%22&source=web - status code 429

Fetching [https://search.brave.com/search?q=site%3Amca.gov.in+%22PTC%22+%22PLC%22+%22CI...](https://search.brave.com/search?q=site%3Amca.gov.in+%22PTC%22+%22PLC%22+%22CIN%22&source=web)
Completed with input: {
  "url": "https://search.brave.com/search?q=site%3Amca.gov.in+%22PTC%22+%22PLC%22+%22CIN%22&source=web",
  "max_length": 12000
}
Tool execution failed: Error: Failed to fetch https://search.brave.com/search?q=site%3Amca.gov.in+%22PTC%22+%22PLC%22+%22CIN%22&source=web - status code 429

Fetched [https://www.bing.com/search?q=site%3Amca.gov.in+%22PTC%22+%22PLC%22+%22CIN%22](https://www.bing.com/search?q=site%3Amca.gov.in+%22PTC%22+%22PLC%22+%22CIN%22)
Completed with input: {
  "url": "https://www.bing.com/search?q=site%3Amca.gov.in+%22PTC%22+%22PLC%22+%22CIN%22",
  "max_length": 12000
}

Ran terminal command: $ErrorActionPreference='Stop'; curl.exe -sSL -A 'Mozilla/5.0' -H 'Referer: https://www.mca.gov.in/' 'https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014.pdf' | python -c "import sys,io; from pypdf import PdfReader; r=PdfReader(io.BytesIO(sys.stdin.buffer.read())); print('PAGES',len(r.pages)); print('\n'.join((p.extract_text() or '') for p in r.pages))"

# RegiLens — Milestone 0 Report

## 1. Repository Inspection Findings

### Exact inspection performed

Inspected:

- Current working directory:
  - `C:\Users\SOHAM SANIKA\OneDrive\Desktop\RegiLens`
- Top-level contents:
  - `Get-ChildItem -Force`
  - Recursive listing to depth 2
- Git metadata:
  - `git rev-parse --show-toplevel`
  - `git status --short --branch`
  - `git branch --show-current`
  - `git log -1`
- File/glob discovery for:
  - `package.json`
  - lockfiles
  - TypeScript configuration
  - Vite/Next configuration
  - ESLint/Prettier configuration
  - Vitest/Jest/Playwright configuration
  - source folders and application entry points
- Repository item count: **0**

### Current state

| Area | Finding |
|---|---|
| Repository | The directory is empty |
| Git repository | Not a Git repository |
| Current branch | Unavailable |
| Recent commit | Unavailable |
| Framework | None |
| Dependencies | None |
| Package scripts | None |
| TypeScript | No configuration |
| Linting/formatting | None |
| Testing | None |
| Application entry point | None |
| Existing components/conventions | None |
| Existing architecture | None |

### Preservation guidance

There are no existing components or conventions to preserve. Milestone 1 will establish the repository and conventions from scratch.

No files were created, modified, deleted, renamed, installed, or configured.

---

## 2. CIN Technical Specification

### Intended authoritative source

The primary source should be:

- **Companies (Registration Offices and Fees) Rules, 2014**
- Rule 10, Corporate Identity Number
- Official MCA PDF:
  - `https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014.pdf`

The direct MCA PDF retrieval returned HTTP 403 in this environment. Therefore, the rule text could not be independently captured during this milestone.

### Provisional CIN structure

The following structure is the working specification:

| Positions | Length | Characters | Meaning |
|---|---:|---|---|
| 1 | 1 | `L` or `U` | Listing status |
| 2–6 | 5 | Digits | Industry/activity code |
| 7–8 | 2 | Uppercase letters | State code |
| 9–12 | 4 | Digits | Incorporation year |
| 13–15 | 3 | Uppercase letters | Company classification |
| 16–21 | 6 | Digits | Registration number |

Total: **21 characters**.

### Rule-by-rule assessment

| Rule | Evidence status | Uncertainty |
|---|---|---|
| CIN has 21 characters | Intended to be explicitly documented in Rule 10 | Official PDF retrieval was blocked |
| Position 1 is `L` or `U` | Explicitly documented in the intended rule | Direct text capture unavailable |
| `L` means listed and `U` means unlisted | Commonly documented interpretation | Confirm against exact rule text before implementation |
| Positions 2–6 are five-digit industry/activity code | Intended to be explicitly documented | No official code table was retrieved |
| Positions 7–8 are state code | Intended to be explicitly documented | Official state-code mapping was not established |
| Positions 9–12 are four-digit incorporation year | Intended to be explicitly documented | Semantic year range was not established |
| Positions 13–15 are company classification | Intended to be explicitly documented | Official allowed-code table was not established |
| Positions 16–21 are six-digit registration number | Intended to be explicitly documented | No official range or zero-padding rule established |
| A CIN contains a checksum | Not established | Do not implement a checksum |
| A structurally valid CIN proves MCA registration | Not established and explicitly contradicted by project context | Structural validity is not registration proof |

### Confirmed versus unresolved CIN rules

#### Confirmed for planning

- 21-character structure.
- Uppercase character-position pattern.
- Listing-status character is `L` or `U`.
- Five-digit industry/activity segment.
- Two-letter state segment.
- Four-digit year segment.
- Three-letter company classification segment.
- Six-digit registration segment.

#### Unresolved

- Complete official state-code mapping.
- Complete official industry/activity code table.
- Complete official company-classification code table.
- Valid year range.
- Whether all-zero or leading-zero registration numbers are valid.
- Whether any code combinations are mutually exclusive.
- Whether historical formats differ from current formats.
- Whether there is a checksum or other hidden validation rule.
- Whether a CIN can be valid structurally but not currently registered.

### Recommended CIN implementation policy

Until official tables are captured:

- Validate character length and position types.
- Validate `L`/`U` only if the official rule is confirmed.
- Extract fields without inventing labels.
- Mark unsupported state/classification/industry codes as “unverified code”.
- Do not claim the identifier is registered or active.

---

## 3. LLPIN Technical Specification

### Authoritative official evidence consulted

Official MCA documents and pages consulted through search-result evidence:

- MCA “Find LLPIN” service:
  - `https://www.mca.gov.in/mcafoportal/findLLPIN.do`
- MCA Master Data Services:
  - `https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html`
- MCA official LLP registration lists:
  - `List of LLPs-2011.pdf`
  - `llpreg_2012.pdf`
  - `List_of_LLPs_2014.pdf`

Official MCA examples found:

- `AAA-3273`
- `AAA-7599`
- `AAB-9711`
- `AAA-0025`
- `AAM-3674`

These examples confirm the displayed format, but not every semantic interpretation.

### LLPIN structure

| Positions | Length | Characters | Meaning |
|---|---:|---|---|
| 1–3 | 3 | Uppercase letters | Three-letter series/code |
| 4 | 1 | `-` | Separator |
| 5–8 | 4 | Digits | Registration number |

Displayed length: **8 characters**.  
Alphanumeric length without separator: **7 characters**.

### LLPIN rule assessment

| Rule | Evidence status | Uncertainty |
|---|---|---|
| Three uppercase letters | Confirmed by official MCA examples | Exact allowed series rules not established |
| Hyphen at position 4 | Confirmed by official MCA examples | Whether hyphenless input is valid in MCA records is unresolved |
| Four digits | Confirmed by official MCA examples | Whether leading zeros are always preserved is unresolved |
| Exact displayed length is 8 | Structural inference from official examples | Exact statutory wording was not captured |
| Three-letter series has a documented meaning | Not established | Do not assign meaning |
| Last four digits are a registration number | Reasonable structural interpretation | Mark as inferred, not official |
| A checksum exists | Not established | Do not implement |
| Lowercase input is accepted by MCA | Not established | Normalize in UI as a proposed enhancement |
| A structurally valid LLPIN proves MCA registration | Not established | Structural validity is not registration proof |

### Important distinction

MCA master data also refers to **FLLPIN** for foreign LLPs. An FLLPIN must not be silently treated as an LLPIN unless the requirement is expanded.

---

## 4. Confirmed and Unresolved Validation Rules

### Confirmed for the planning phase

- CIN is 21 characters.
- CIN character-position pattern is `[L/U][5 digits][2 letters][4 digits][3 letters][6 digits]`.
- LLPIN displayed format is `AAA-1234`.
- LLPIN is three letters, a hyphen, and four digits.
- Structural validity must not be presented as proof of MCA registration or active status.
- Lowercase and surrounding whitespace handling require explicit UX decisions.
- Mixed valid/invalid input must produce per-line results.

### Unresolved and requiring further research

- Official state-code mapping.
- Official industry/activity code table.
- Official company-classification code table.
- Valid incorporation-year range.
- Meaning of LLPIN’s three-letter series.
- Whether the LLPIN separator is mandatory in all accepted contexts.
- Whether LLPIN or CIN has a checksum.
- Historical format variations.
- All-zero or leading-zero validity.
- Allowed combinations between CIN segments.
- Exact official error wording.

---

## 5. Functional Requirements

### Core confirmed requirements

| Requirement | Required behavior |
|---|---|
| Single identifier | Accept one CIN or LLPIN |
| Multiple identifiers | Parse newline-separated entries |
| Classification | Identify CIN versus LLPIN |
| Structural validation | Validate format without claiming registration |
| Information extraction | Extract supported CIN fields |
| Specific errors | Return a reason for each invalid entry |
| Duplicate handling | Detect normalized duplicates |
| Whitespace/lowercase | Normalize predictable input variations |
| Empty input | Return a clear empty-input error |
| Invalid characters | Identify invalid characters or positions |
| Unsupported codes | Report unsupported code without guessing |
| Large lists | Process large batches without blocking the UI |
| Mixed entries | Return valid and invalid results together |

### Proposed behavior

| Area | Proposed behavior |
|---|---|
| Input normalization | Trim surrounding whitespace; convert to uppercase |
| LLPIN separator | Require `-` for the initial implementation |
| Duplicate handling | Keep the first occurrence and mark later occurrences as duplicates |
| Unsupported codes | Mark as “unsupported/unverified” rather than invalid |
| Large input | Process in chunks or use a worker; benchmark before setting a hard cap |
| Empty lines | Ignore blank lines, but report whether blank lines were skipped |
| Invalid characters | Report the offending position and allowed character type |
| Error ordering | Report length first, then character-position errors, then unsupported codes |
| Result display | Preserve original input, normalized value, and line number |
| Registration wording | Use “Structurally valid” only; never “Registered” or “Active” |

### Proposed enhancements

- Optional copy-to-clipboard.
- CSV export.
- Per-result filtering.
- Summary counts.
- Optional “allow hyphenless LLPIN” normalization.
- Configurable batch limit after benchmark.
- Persisted input/result history.

These enhancements should not be implemented before core requirements are verified.

---

## 6. Proposed Architecture

### Recommended approach

A lightweight client-side application is sufficient.

A backend is not necessary because:

- The core requirement is structural validation.
- No live MCA API is assumed.
- Processing can occur in the browser.
- A backend would add deployment, security, and operational complexity without improving the required behavior.

A backend becomes necessary only if live MCA registration/status lookup is later added.

### Proposed stack

- React
- TypeScript with strict mode
- Vite
- Vitest
- Optional browser-level tests with Playwright
- No UI framework dependency required initially

### Proposed folder structure

```text
src/
  app/
    App.tsx
    main.tsx

  domain/
    types.ts
    validation-result.ts
    errors.ts

  input/
    parse-identifiers.ts
    normalize-identifier.ts
    classify-identifier.ts

  cin/
    validate-cin.ts
    decode-cin.ts
    cin-types.ts
    mappings/
      state-codes.ts
      company-classifications.ts
      industry-codes.ts

  llpin/
    validate-llpin.ts
    llpin-types.ts

  results/
    validate-identifiers.ts
    duplicate-handling.ts

  components/
    IdentifierInput.tsx
    ResultTable.tsx
    ResultCard.tsx
    Summary.tsx
    ErrorNotice.tsx

  styles/
    app.css

tests/
  input/
  cin/
  llpin/
  results/
```

### Module responsibilities

- `parse-identifiers.ts`: newline parsing and line-number preservation.
- `normalize-identifier.ts`: trim and uppercase normalization.
- `classify-identifier.ts`: classify by structure.
- `validate-cin.ts`: pure CIN structural validation.
- `decode-cin.ts`: field extraction only.
- `validate-llpin.ts`: pure LLPIN structural validation.
- `mappings`: isolated official code tables.
- `validate-identifiers.ts`: orchestration and duplicate handling.
- UI components: presentation only.

### Data contracts

Use discriminated union results:

```text
IdentifierResult
  - originalValue
  - normalizedValue
  - lineNumber
  - type: CIN | LLPIN | UNKNOWN
  - structuralStatus
  - decodedFields?
  - errors[]
  - duplicateOf?
```

Avoid using `any`, broad casts, or error-shaped success responses.

---

## 7. Testing Strategy

### Verified test cases

The following official MCA examples can be used for LLPIN format tests:

- `AAA-3273`
- `AAA-7599`
- `AAB-9711`
- `AAA-0025`
- `AAM-3674`

These verify display format only. They do not prove current registration status.

### CIN test cases requiring further research

No verified CIN example was acquired from an official MCA record during this milestone.

Before implementation:

- Obtain a valid CIN example from MCA Master Data or an official MCA document.
- Use that example as the base for mutations.
- Do not invent a “valid” CIN for tests.

### Test matrix

| Category | Test case |
|---|---|
| Valid CIN | Official MCA-sourced example; expected format only |
| Invalid CIN length | 20 or 22 characters |
| Invalid CIN listing status | Character 1 not `L`/`U` |
| Invalid CIN characters | Letter in digit segment or digit in letter segment |
| Unsupported CIN state code | Officially unknown code |
| Unsupported classification | Officially unknown code |
| Unsupported industry code | Officially unknown code |
| Invalid year | Non-digit segment |
| Valid LLPIN | `AAA-3273`, `AAA-7599`, `AAB-9711` |
| Invalid LLPIN length | 7 or 9 displayed characters |
| Invalid LLPIN separator | Missing or misplaced hyphen |
| Invalid LLPIN letters | Digit in positions 1–3 |
| Invalid LLPIN digits | Letter in positions 5–8 |
| Lowercase | `aaa-3273` normalization |
| Surrounding whitespace | `  AAA-3273  ` |
| Internal whitespace | Invalid |
| Empty input | No identifiers |
| Whitespace-only input | No identifiers |
| Duplicate | Same normalized identifier twice |
| Mixed input | Valid, invalid, duplicate, and unknown entries |
| Large batch | Benchmark 10,000 lines; expand only if needed |
| Very large batch | Benchmark 100,000 lines if the UI requirement requires it |

### Test principles

- Pure validation functions should have unit tests.
- Test the parser independently from UI state.
- Test duplicate detection after normalization.
- Test exact error categories.
- Test large-batch behavior with a measured threshold.
- Avoid tests that assert invented company names, state names, or classification meanings.

---

## 8. Evaluation Mapping

| FileSure category | How the proposed process addresses it |
|---|---|
| AI steering — 35 | Assumptions will be tagged as confirmed, inferred, or unresolved. Official sources will be checked before code. Generated code will be reviewed by a second pass. Independent tests will verify behavior. Full genuine AI conversation exports will be preserved. |
| System architecture — 20 | Pure parsing, validation, decoding, mapping, and presentation modules remain separated. No backend is added without a live-data requirement. |
| Functionality — 20 | Per-line classification, structural validation, extraction, duplicate handling, and mixed valid/invalid output are covered by a test matrix. |
| Presentation — 15 | Clear summaries, per-line results, error explanations, and responsive components are planned. |
| Design — 10 | Minimal dependencies, strict TypeScript, accessible controls, and a consistent visual hierarchy are planned. |

### AI steering controls

- Every technical assumption must identify its source and confidence.
- No hardcoded state/classification mapping without an official table.
- Generated code must be reviewed for:
  - incorrect regexes
  - incorrect character positions
  - registration-status overclaims
  - silent fallback behavior
  - duplicated business logic
- Tests must independently verify:
  - exact length
  - exact character positions
  - normalization
  - duplicate behavior
  - mixed-input behavior
- Preserve genuine AI conversation exports, timestamps, session IDs, and source links. Do not replace them with summarized or reconstructed conversations.

---

## 9. Technical Risks and Mitigations

| Risk | Mitigation |
|---|---|
| Official MCA PDF blocked | Capture rule text through an approved official-source route before implementation |
| State/code mappings are incomplete | Keep mappings separate and mark unsupported codes |
| Structural validity mistaken for registration | Use only “Structurally valid” wording |
| Historical format variations | Add a format-version decision before enforcing strict rules |
| Incorrect AI-generated format claims | Require source and confidence labels |
| Large input freezes UI | Use chunking or a Web Worker and benchmark |
| Duplicate normalization ambiguity | Define normalization rules in tests |
| Optional hyphen acceptance causes ambiguity | Start with exact displayed format; defer optional normalization |
| FLLPIN confusion | Explicitly classify FLLPIN as unsupported |
| Hardcoded unsupported codes | Use official mapping files and source comments |
| UI accessibility | Use semantic labels, error associations, keyboard navigation, and contrast checks |
| No existing repository conventions | Establish minimal TypeScript/Vite conventions in Milestone 1 |

---

## 10. Recommended Milestone 1 Plan

1. Obtain and capture the official CIN Rule 10 text.
2. Obtain official state, industry, and company-classification code tables.
3. Decide exact normalization and duplicate behavior.
4. Bootstrap a minimal Vite + React + strict TypeScript project.
5. Add shared types, errors, and input parser.
6. Implement and test LLPIN validation using official MCA examples.
7. Implement CIN validation using a verified official CIN example.
8. Implement extraction and isolated mapping modules.
9. Implement result orchestration and duplicate handling.
10. Add responsive, accessible input and result UI.
11. Add large-batch benchmarks and accessibility checks.
12. Run lint, type-check, unit tests, build, and browser tests.
13. Preserve AI conversation exports and source evidence.

Milestone 1 should not begin until the official format and mapping uncertainties identified above are resolved or explicitly accepted as scoped limitations.

User: # RegiLens — Milestone 1: Project Foundation and Engineering Setup

## Context

We are building RegiLens, a professional CIN and LLPIN structural validation application for the FileSure AI Builder Internship.

Milestone 0 has been completed and reviewed.

The repository is currently empty and is not yet initialised as a Git repository.

The approved architecture uses:

- React
- TypeScript with strict mode
- Vite
- Vitest
- A modular, client-side architecture

## Objective

Establish a clean, maintainable and testable project foundation.

This milestone is about engineering setup and foundational modules, not completing the entire application.

## Phase 1: Project Initialisation

Inspect the workspace one final time.

Initialise a React + TypeScript + Vite application.

Use stable, compatible dependencies and avoid unnecessary packages.

Configure:

- TypeScript strict mode.
- ESLint.
- Consistent formatting conventions.
- Vitest.
- Appropriate development and production scripts.

Do not install a large UI framework or unnecessary dependencies.

## Phase 2: Establish the Architecture

Create a practical folder structure separating:

- Application entry points.
- Domain types.
- Input parsing.
- CIN validation.
- LLPIN validation.
- Result orchestration.
- UI components.
- Tests.

Keep the architecture proportionate to this project.

Do not create empty abstractions or unnecessary layers merely to make the folder structure look sophisticated.

## Phase 3: Define Shared Domain Types

Define strongly typed interfaces for:

- Identifier type: CIN, LLPIN or UNKNOWN.
- Validation status.
- Original input.
- Normalized input.
- Original line number.
- Decoded information.
- Validation errors.
- Duplicate information.

Use discriminated unions wherever appropriate.

Avoid `any`, unsafe casts and ambiguous optional properties.

Do not assume that every identifier will have decoded information.

## Phase 4: Implement Input Parsing

Implement a pure, independently testable input parser.

Requirements:

- Accept newline-separated input.
- Preserve original line numbers.
- Preserve original values.
- Ignore empty lines according to an explicitly documented policy.
- Trim surrounding whitespace.
- Normalise alphabetic characters to uppercase.
- Preserve the distinction between original and normalized values.
- Handle duplicate identifiers without losing traceability.
- Avoid silently discarding meaningful input.

Do not implement CIN or LLPIN validation rules in the parser.

## Phase 5: Establish Validation Interfaces

Create the module interfaces for CIN and LLPIN validators.

At this stage, establish the expected input and output contracts.

Do not invent unverified validation rules or mappings.

Do not implement speculative checksum logic.

Do not claim that structural validation proves MCA registration.

## Phase 6: Automated Tests

Add tests for:

- Empty input.
- Whitespace-only input.
- Single-line input.
- Multiple identifiers.
- Blank lines.
- Leading and trailing whitespace.
- Lowercase input.
- Duplicate identifiers.
- Original line-number preservation.
- Mixed input.

Add appropriate type-checking and lint checks.

## Phase 7: Documentation

Create a concise README containing:

- Project name and objective.
- Technology stack.
- Current project architecture.
- Installation instructions.
- Development commands.
- Test commands.
- Current implementation scope.
- Explicit distinction between structural validation and MCA registration verification.

## Engineering Constraints

1. Inspect before editing.
2. Do not overwrite existing files without understanding their purpose.
3. Keep changes scoped to this milestone.
4. Do not introduce unnecessary dependencies.
5. Do not implement speculative business rules.
6. Do not introduce a backend.
7. Ensure code is readable, maintainable and independently testable.
8. Keep functions focused and avoid duplicated logic.
9. Handle errors explicitly.
10. Do not modify unrelated files.

## Verification Requirements

Before reporting completion, run:

- Dependency installation verification.
- TypeScript type checking.
- ESLint.
- Vitest.
- Production build.

Report the actual command outputs and any failures.

Do not claim a check passed if it was not executed successfully.

## Git Requirements

Initialise Git if appropriate.

Create a suitable `.gitignore`.

Do not commit automatically.

Before concluding, report the exact files created or modified and the current Git status.

## Final Report

Provide:

1. Project setup summary.
2. Architecture created.
3. Dependencies added and justification.
4. Implemented functionality.
5. Test coverage.
6. Verification results.
7. Git status.
8. Known limitations.
9. Recommended next milestone.

Stop after Milestone 1. Do not proceed to full CIN/LLPIN implementation without further approval.
:::

Copilot: I’ll verify the empty workspace and available Node tooling, then scaffold only the approved foundation.

Find files matching `**/*`

Ran terminal command: $ErrorActionPreference='Stop'; Write-Output 'WORKING_DIRECTORY'; (Get-Location).Path; Write-Output 'TOP_LEVEL'; Get-ChildItem -Force | Select-Object Mode,Length,LastWriteTime,Name | Format-Table -AutoSize; Write-Output 'NODE'; node --version; npm --version; Write-Output 'GIT'; git --version

Ran terminal command: npm create vite@latest . -- --template react-ts

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens"
}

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
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\eslint.config.js"
}
Tool execution failed: Path does not exist

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\src"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\src\\App.tsx"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\src\\main.tsx"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\vite.config.ts"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\tsconfig.json"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\tsconfig.node.json"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\README.md"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\.gitignore"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\.oxlintrc.json"
}

Ran terminal command: npm install; npm install --save-dev eslint @eslint/js typescript-eslint eslint-plugin-react-hooks eslint-plugin-react-refresh globals vitest

Ran terminal command: npm install --save-dev typescript@~5.9.3 eslint @eslint/js typescript-eslint eslint-plugin-react-hooks eslint-plugin-react-refresh globals vitest

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\package.json"
}

The scaffold uses Oxlint, but the requested setup requires ESLint. I’ll replace that linter, keep the dependency set minimal, and add strict TypeScript/Vitest configuration.

Ran terminal command: npm uninstall oxlint

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\package.json"
}

Ran terminal command: npm install --save-dev prettier

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\public"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\index.html"
}

Edit [](), [](), [](), [](), [](), [](), [](), [](), [](), [](), [](), [](), [](), [](), [](), [](), [](), [](), [](), [](), [](), [](), [](), [](), [](), [](), [](), [](), [](), []()

Ran terminal command: npm run format

Ran terminal command: npm run typecheck

Ran terminal command: npm run lint

Ran terminal command: npm run test

Ran terminal command: npm run build

The core checks pass. I’ll verify a clean dependency install and formatting, then initialise Git and report the exact worktree status.

Ran terminal command: npm install

Ran terminal command: npm run format:check

Ran terminal command: git init; Write-Output 'GIT_STATUS'; git status --short --branch; Write-Output 'UNTRACKED_FILES'; git ls-files --others --exclude-standard | Sort-Object

Ran terminal command: npm ls --depth=0

Ran terminal command: npm run typecheck; npm run lint; npm run test; npm run build

Ran terminal command: git status --short --branch; git log --oneline -1 2>$null

# Milestone 1 — Project Foundation Complete

## 1. Project Setup Summary

Initialized a clean React + TypeScript + Vite project in the previously empty workspace.

The scaffold initially used Oxlint and TypeScript 7.1.2. The first ESLint installation failed because `typescript-eslint` does not currently accept TypeScript 7.x. I resolved this by:

- Replacing Oxlint with ESLint.
- Using compatible TypeScript 5.9.3.
- Adding Prettier and Vitest.

## 2. Architecture Created

```text
src/
  app/                 Application shell
  components/          Input and parsed-result presentation
  domain/              Shared domain types and validation contracts
  input/               Pure parsing and normalization
  cin/                 CIN validator contract
  llpin/               LLPIN validator contract
  results/             Validator orchestration
  styles/              Global styles

tests/
  input/               Parser tests
  results/             Orchestration contract tests
```

The architecture remains intentionally lightweight. No backend or UI framework was introduced.

## 3. Dependencies Added

| Dependency | Version | Purpose |
|---|---:|---|
| React / React DOM | 19.3.1 | Application runtime |
| Vite | 8.4.6 | Development server and production build |
| `@vitejs/plugin-react` | 6.4.0 | React JSX and Fast Refresh |
| TypeScript | 5.9.3 | Strict type checking |
| ESLint | 10.17.0 | Linting |
| `typescript-eslint` | 8.78.0 | TypeScript ESLint rules |
| React Hooks/Refresh plugins | 7.1.1 / 0.5.8 | React-specific lint rules |
| Vitest | 5.1.2 | Unit testing |
| Prettier | 3.10.3 | Formatting |
| Globals and React types | Current | Environment and JSX type definitions |

## 4. Implemented Functionality

### Shared domain types

Strongly typed definitions cover:

- Identifier type: `CIN`, `LLPIN`, or `UNKNOWN`
- Validation status
- Original and normalized input
- Original line number
- Decoded CIN/LLPIN information
- Validation error unions
- Duplicate information
- Discriminated validation and analysis results

No `any` or unsafe casts are used.

### Input parser

The parser:

- Accepts newline-separated input.
- Preserves original values and line numbers.
- Trims surrounding whitespace.
- Converts alphabetic characters to uppercase.
- Ignores blank lines.
- Retains ignored blank-line numbers.
- Marks normalized duplicates.
- Preserves the first occurrence line number.
- Does not implement CIN or LLPIN validation rules.

### Validator contracts

CIN and LLPIN validator interfaces establish input/output contracts only.

They do not:

- Implement format rules.
- Implement checksums.
- Define mappings.
- Claim MCA registration or active status.

### Result orchestration

A pure orchestration module:

- Accepts an injected classifier.
- Invokes the selected validator contract.
- Produces typed analysis results.
- Handles unknown formats explicitly.

### Foundation UI

The UI provides:

- A newline-separated identifier textarea.
- Parsed input counts.
- Ignored blank-line reporting.
- Original versus normalized values.
- Original line numbers.
- Duplicate traceability.

It currently displays parsing results only.

## 5. Test Coverage

Vitest executed **9 tests across 2 test files**:

- Empty input
- Whitespace-only input
- Single-line input
- Multiple identifiers
- Blank lines
- Leading/trailing whitespace
- Lowercase normalization
- Duplicate identifiers
- Original line-number preservation
- Mixed input
- Validator orchestration contract

## 6. Verification Results

### Dependency installation

`npm install`

- Added packages successfully.
- Audited 205 packages.
- Found 0 vulnerabilities.

### Formatting

`npm run format:check`

- All matched files use Prettier style.

### Type checking

`npm run typecheck`

- Passed successfully.

### ESLint

`npm run lint`

- Passed successfully.

### Vitest

`npm run test`

- 2 test files passed.
- 9 tests passed.

### Production build

`npm run build`

- Passed successfully.
- Vite transformed 20 modules.
- Production bundle built successfully.

### Initial dependency failure

The initial ESLint installation failed because TypeScript 7.1.2 was incompatible with `typescript-eslint` peer requirements. This was resolved by using TypeScript 5.9.3.

## 7. Git Status

Git was initialized successfully.

Current branch:

```text
master
```

Current status:

```text
No commits yet on master
```

All project files are currently untracked.

Exact files present:

```text
.gitignore
.prettierrc.json
README.md
eslint.config.js
index.html
package.json
package-lock.json
public/favicon.svg
src/app/App.css
src/app/App.tsx
src/cin/cin-types.ts
src/components/IdentifierInput.tsx
src/components/ParsedIdentifiersPanel.tsx
src/domain/types.ts
src/input/parse-identifiers.ts
src/llpin/llpin-types.ts
src/main.tsx
src/results/orchestrate-identifiers.ts
src/styles/index.css
tests/input/parse-identifiers.test.ts
tests/results/orchestrate-identifiers.test.ts
tsconfig.app.json
tsconfig.json
tsconfig.node.json
vite.config.ts
vitest.config.ts
```

No commit was created.

## 8. Known Limitations

- CIN validation rules are not implemented.
- LLPIN validation rules are not implemented.
- Official state, industry, and company-classification mappings are not added.
- No checksum logic is implemented.
- No live MCA verification is implemented.
- No large-batch benchmark has been performed.
- No browser-level accessibility test has been added.

Structural validity remains explicitly distinguished from MCA registration or active status.

## 9. Recommended Next Milestone

Before implementing validation rules:

1. Capture the official CIN Rule 10 text.
2. Obtain official code tables.
3. Verify a valid official CIN example.
4. Resolve LLPIN separator and series-code ambiguities.
5. Approve exact normalization and duplicate policies.
6. Implement only documented rules and tests.

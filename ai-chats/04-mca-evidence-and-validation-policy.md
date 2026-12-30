# Milestones 2.4–2.5 — Official MCA Evidence and Evidence-Based Validation Policy

> Conversation record segment from the supplied RegiLens Copilot Chat transcript. Original transcript lines: 3819–4808.

---

User: # RegiLens — Milestone 2.4: Official MCA Specification Verification
This milestone is research and documentation only. Do not modify application code.

## Objective
Establish an evidence-backed specification for CIN, LLPIN, and FLLPIN identifiers using official Indian government and MCA sources.

The purpose is to prevent RegiLens from presenting assumptions as verified MCA rules.

## Phase 1 — Research official sources
Prioritize:

1. Ministry of Corporate Affairs (MCA) official website.
2. MCA Companies Act, rules, notifications, circulars, and official forms.
3. Official MCA master-data services and help documentation.
4. Gazette of India and other official government publications where relevant.
Search for authoritative information on:

- CIN structure and character positions.
- Listing-status character.
- Industry/activity code.
- State/ROC code.
- Incorporation year.
- Company classification.
- Registration number.
- LLPIN structure.
- FLLPIN structure and distinction from LLPIN.
- Historical format changes, if documented.
Do not treat search-result snippets, third-party websites, blogs, or code repositories as authoritative proof.

## Phase 2 — Evidence ledger
Create a structured research document:

`docs/mca-specification-evidence.md`

For every proposed rule, record:

Field | Required information

Rule | Exact rule being investigated

Source | Official document/page title

URL | Direct source URL

Authority | MCA / Gazette / other government source

Evidence | Relevant quotation or precise description

Location | Page, section, rule, or paragraph

Conclusion | Verified / Partially verified / Unverified

Implementation impact | What RegiLens can safely validate
Include access dates and explain inaccessible sources.

## Phase 3 — Separate validation levels
Document three separate levels:

1. **Structural validation:** Character positions, lengths, and separators.
2. **Semantic validation:** Whether individual codes correspond to documented meanings or permitted values.
3. **Registration verification:** Whether the identifier actually exists in MCA records and its current status.
Do not conflate these levels.

## Phase 4 — Resolve uncertainty
For each unresolved rule:

- Explain what evidence is missing.
- State whether the rule should remain unimplemented.
- Identify what official source would resolve it.
- Avoid inventing fallback values or assumptions.
Specifically investigate:

- Complete state/ROC code coverage.
- Industry/activity code coverage.
- Company classification coverage.
- Allowed incorporation-year ranges.
- LLPIN series rules and leading-zero behavior.
- FLLPIN format and classification.
- Historical identifier formats.
- Whether any checksum or additional validation rule officially exists.
Do not assume a checksum exists or does not exist without evidence.

## Phase 5 — Source-quality review
For every source:

- Confirm that it is genuinely official.
- Check that the document is relevant to the exact rule.
- Prefer primary documents over summaries.
- Record publication/effective dates where available.
- Do not interpret procedural rules as complete identifier specifications.
- Do not treat example identifiers as proof of every format rule.
If an MCA source returns HTTP 403 or cannot be accessed, record that limitation. Do not silently substitute an unofficial source.

## Constraints

- Research and documentation only.
- No source-code changes.
- No guessed mappings.
- No third-party source presented as official MCA evidence.
- No claims of live registration verification.
- No invented FLLPIN format.
- No commit or deployment.

## Final report
Provide:

1. Official sources located.
2. Verified CIN rules.
3. Verified LLPIN rules.
4. Verified FLLPIN rules, if available.
5. Unverified rules and reasons.
6. Source access limitations.
7. Recommended implementation boundaries.
8. Evidence document path.
9. Confirmation that application code was not modified.

Copilot: I’ll inspect the workspace and existing docs, then locate and verify primary government sources before writing the evidence ledger.

Search for `MCA|CIN|LLPIN|FLLPIN`
Tool execution failed: Search paths do not exist: C:\Users\SOHAM SANIKA\OneDrive\Desktop\RegiLens\docs

Find files matching `docs/**/*`

Ran terminal command: $ErrorActionPreference='Stop'; Write-Output 'WORKING_DIRECTORY'; (Get-Location).Path; Write-Output 'GIT_STATUS'; git status --short --branch; Write-Output 'TOP_LEVEL'; Get-ChildItem -Force | Select-Object Mode,Length,LastWriteTime,Name | Format-Table -AutoSize; Write-Output 'DOCS'; if (Test-Path docs) { Get-ChildItem docs -Force | Select-Object Mode,Length,LastWriteTime,Name | Format-Table -AutoSize } else { Write-Output 'docs directory absent' }

Fetched [https://www.bing.com/search?q=site%3Aegazette.nic.in+%22Companies+%28Registra...](https://www.bing.com/search?q=site%3Aegazette.nic.in+%22Companies+%28Registration+Offices+and+Fees%29+Rules%2C+2014%22)
Completed with input: {
  "url": "https://www.bing.com/search?q=site%3Aegazette.nic.in+%22Companies+%28Registration+Offices+and+Fees%29+Rules%2C+2014%22",
  "max_length": 12000
}

Fetched [https://www.bing.com/search?q=site%3Amca.gov.in+%22List_of_LLPs_2014.pdf%22](https://www.bing.com/search?q=site%3Amca.gov.in+%22List_of_LLPs_2014.pdf%22)
Completed with input: {
  "url": "https://www.bing.com/search?q=site%3Amca.gov.in+%22List_of_LLPs_2014.pdf%22",
  "max_length": 12000
}

Fetched [https://www.bing.com/search?q=site%3Aindiacode.nic.in+%22Companies+%28Registr...](https://www.bing.com/search?q=site%3Aindiacode.nic.in+%22Companies+%28Registration+Offices+and+Fees%29+Rules%2C+2014%22)
Completed with input: {
  "url": "https://www.bing.com/search?q=site%3Aindiacode.nic.in+%22Companies+%28Registration+Offices+and+Fees%29+Rules%2C+2014%22",
  "max_length": 12000
}

Fetched [https://www.bing.com/search?q=site%3Aindiacode.nic.in+%22Corporate+Identity+N...](https://www.bing.com/search?q=site%3Aindiacode.nic.in+%22Corporate+Identity+Number%22+%22Rule+10%22)
Completed with input: {
  "url": "https://www.bing.com/search?q=site%3Aindiacode.nic.in+%22Corporate+Identity+Number%22+%22Rule+10%22",
  "max_length": 12000
}

Fetched [https://indiacode.gov.in/items/497e85e3-ada8-40be-aae9-1a4761ba69f3?format=pdf](https://indiacode.gov.in/items/497e85e3-ada8-40be-aae9-1a4761ba69f3?format=pdf)
Completed with input: {
  "url": "https://indiacode.gov.in/items/497e85e3-ada8-40be-aae9-1a4761ba69f3?format=pdf",
  "max_length": 20000
}

Fetched [https://indiacode.gov.in/items/497e85e3-ada8-40be-aae9-1a4761ba69f3](https://indiacode.gov.in/items/497e85e3-ada8-40be-aae9-1a4761ba69f3)
Completed with input: {
  "url": "https://indiacode.gov.in/items/497e85e3-ada8-40be-aae9-1a4761ba69f3",
  "max_length": 20000
}

Fetched [https://www.indiacode.nic.in/items/497e85e3-ada8-40be-aae9-1a4761ba69f3](https://www.indiacode.nic.in/items/497e85e3-ada8-40be-aae9-1a4761ba69f3)
Completed with input: {
  "url": "https://www.indiacode.nic.in/items/497e85e3-ada8-40be-aae9-1a4761ba69f3",
  "max_length": 20000
}

Fetched [https://indiacode.gov.in/main.3b934241d68362cb.js](https://indiacode.gov.in/main.3b934241d68362cb.js)
Completed with input: {
  "url": "https://indiacode.gov.in/main.3b934241d68362cb.js",
  "max_length": 20000
}

Fetched [https://indiacode.gov.in/server/api/core/items/497e85e3-ada8-40be-aae9-1a4761...](https://indiacode.gov.in/server/api/core/items/497e85e3-ada8-40be-aae9-1a4761ba69f3)
Completed with input: {
  "url": "https://indiacode.gov.in/server/api/core/items/497e85e3-ada8-40be-aae9-1a4761ba69f3",
  "max_length": 20000
}

Fetched [https://indiacode.gov.in/server/api/core/items/497e85e3-ada8-40be-aae9-1a4761...](https://indiacode.gov.in/server/api/core/items/497e85e3-ada8-40be-aae9-1a4761ba69f3/bundles)
Completed with input: {
  "url": "https://indiacode.gov.in/server/api/core/items/497e85e3-ada8-40be-aae9-1a4761ba69f3/bundles",
  "max_length": 20000
}

Fetched [https://indiacode.gov.in/server/api/core/bundles/d7caf801-33d4-4482-8700-7f3e...](https://indiacode.gov.in/server/api/core/bundles/d7caf801-33d4-4482-8700-7f3ed3c53dff/bitstreams)
Completed with input: {
  "url": "https://indiacode.gov.in/server/api/core/bundles/d7caf801-33d4-4482-8700-7f3ed3c53dff/bitstreams",
  "max_length": 20000
}

Fetched [https://indiacode.gov.in/server/api/core/bitstreams/b81f5303-cca2-40e9-b210-d...](https://indiacode.gov.in/server/api/core/bitstreams/b81f5303-cca2-40e9-b210-d977e22ee61f/content)
Completed with input: {
  "url": "https://indiacode.gov.in/server/api/core/bitstreams/b81f5303-cca2-40e9-b210-d977e22ee61f/content",
  "max_length": 20000
}

Search for `Corporate Identity Number|CIN|Rule 10|corporate identity`

Read [](), lines 1 to 120
Completed with input: {
  "path": "C:\\Users\\SOHAMS~1\\AppData\\Local\\Temp\\1798485102178-copilot-tool-output-95aa091a764a4afb98903808ae61cc61.txt",
  "view_range": [
    1,
    120
  ]
}

Search for `Corporate|Identity|CIN|corporate|identity`

Read [](), lines 120 to 300
Completed with input: {
  "path": "C:\\Users\\SOHAMS~1\\AppData\\Local\\Temp\\1798485102178-copilot-tool-output-95aa091a764a4afb98903808ae61cc61.txt",
  "view_range": [
    120,
    300
  ]
}

Fetched [https://indiacode.gov.in/server/api/core/bundles/eff266e7-f092-4264-8897-c9a8...](https://indiacode.gov.in/server/api/core/bundles/eff266e7-f092-4264-8897-c9a8cf50880c/bitstreams)
Completed with input: {
  "url": "https://indiacode.gov.in/server/api/core/bundles/eff266e7-f092-4264-8897-c9a8cf50880c/bitstreams",
  "max_length": 20000
}

Ran terminal command: $url='https://indiacode.gov.in/server/api/core/bitstreams/37f98e6f-5359-4252-80fe-046fe82474cd/content'; $out="$env:TEMP\regilens-chapter24.pdf"; curl.exe -sSL -o $out $url; python -c "import io; from pypdf import PdfReader; p=io.open(r'$out','rb'); r=PdfReader(p); print('PAGES',len(r.pages)); print('\n'.join((x.extract_text() or '') for x in r.pages))"

Ran terminal command: python -c "import io; from pypdf import PdfReader; p=io.open(r'$env:TEMP\regilens-chapter24.pdf','rb'); r=PdfReader(p); out=io.open(r'$env:TEMP\regilens-chapter24.txt','w',encoding='utf-8'); out.write('\n'.join((x.extract_text() or '') for x in r.pages)); out.close(); print('WROTE',len(r.pages),'pages')"

Search for `Corporate Identity|corporate identity|Identity Number|CIN|Rule 10|10\.`

Read [](), lines 220 to 245
Completed with input: {
  "path": "C:\\Users\\SOHAMS~1\\AppData\\Local\\Temp\\regilens-chapter24.txt",
  "view_range": [
    220,
    245
  ]
}

Fetched [https://www.bing.com/search?q=site%3Aindiacode.gov.in+%22Limited+Liability+Pa...](https://www.bing.com/search?q=site%3Aindiacode.gov.in+%22Limited+Liability+Partnership+Act%2C+2008%22)
Completed with input: {
  "url": "https://www.bing.com/search?q=site%3Aindiacode.gov.in+%22Limited+Liability+Partnership+Act%2C+2008%22",
  "max_length": 12000
}

Fetched [https://www.bing.com/search?q=site%3Aindiacode.gov.in+%22Limited+Liability+Pa...](https://www.bing.com/search?q=site%3Aindiacode.gov.in+%22Limited+Liability+Partnership+Rules%2C+2009%22)
Completed with input: {
  "url": "https://www.bing.com/search?q=site%3Aindiacode.gov.in+%22Limited+Liability+Partnership+Rules%2C+2009%22",
  "max_length": 12000
}

Fetched [https://www.bing.com/search?q=site%3Aindiacode.gov.in+%22LLPIN%22](https://www.bing.com/search?q=site%3Aindiacode.gov.in+%22LLPIN%22)
Completed with input: {
  "url": "https://www.bing.com/search?q=site%3Aindiacode.gov.in+%22LLPIN%22",
  "max_length": 12000
}

Fetched [https://www.bing.com/search?q=site%3Aindiacode.gov.in+%22Foreign+Limited+Liab...](https://www.bing.com/search?q=site%3Aindiacode.gov.in+%22Foreign+Limited+Liability+Partnership%22)
Completed with input: {
  "url": "https://www.bing.com/search?q=site%3Aindiacode.gov.in+%22Foreign+Limited+Liability+Partnership%22",
  "max_length": 12000
}

Fetched [https://indiacode.gov.in/server/api/core/bitstreams/4c276fd9-58d3-4f10-9ba1-7...](https://indiacode.gov.in/server/api/core/bitstreams/4c276fd9-58d3-4f10-9ba1-760d41f74b43/content)
Completed with input: {
  "url": "https://indiacode.gov.in/server/api/core/bitstreams/4c276fd9-58d3-4f10-9ba1-760d41f74b43/content",
  "max_length": 20000
}

Ran terminal command: $url='https://indiacode.gov.in/server/api/core/bitstreams/4c276fd9-58d3-4f10-9ba1-760d41f74b43/content'; $out="$env:TEMP\regilens-llp-act.pdf"; curl.exe -sSL -o $out $url; python -c "import io; from pypdf import PdfReader; p=io.open(r'$out','rb'); r=PdfReader(p); out=io.open(r'$env:TEMP\regilens-llp-act.txt','w',encoding='utf-8'); out.write('\n'.join((x.extract_text() or '') for x in r.pages)); out.close(); print('PAGES',len(r.pages))"

Search for `LLPIN|Limited Liability Partnership Identification|Identification Number|numb...`

Fetched [https://www.bing.com/search?q=site%3Aindiacode.gov.in%2Fserver%2Fapi%2Fcore%2...](https://www.bing.com/search?q=site%3Aindiacode.gov.in%2Fserver%2Fapi%2Fcore%2Fbitstreams+%22Limited+Liability+Partnership+Rules%2C+2009%22)
Completed with input: {
  "url": "https://www.bing.com/search?q=site%3Aindiacode.gov.in%2Fserver%2Fapi%2Fcore%2Fbitstreams+%22Limited+Liability+Partnership+Rules%2C+2009%22",
  "max_length": 12000
}

Fetched [https://indiacode.gov.in/server/api/discover/search/objects?query=Limited%20L...](https://indiacode.gov.in/server/api/discover/search/objects?query=Limited%20Liability%20Partnership%20Rules%202009&size=20)
Completed with input: {
  "url": "https://indiacode.gov.in/server/api/discover/search/objects?query=Limited%20Liability%20Partnership%20Rules%202009&size=20",
  "max_length": 20000
}

Fetched [https://indiacode.gov.in/server/api/discover/search/objects?query=%22Limited%...](https://indiacode.gov.in/server/api/discover/search/objects?query=%22Limited%20Liability%20Partnership%20Rules%2C%202009%22&size=20)
Completed with input: {
  "url": "https://indiacode.gov.in/server/api/discover/search/objects?query=%22Limited%20Liability%20Partnership%20Rules%2C%202009%22&size=20",
  "max_length": 20000
}

Fetched [https://indiacode.gov.in/server/api/core/items/5475f41f-6c48-412d-a512-d94ea7...](https://indiacode.gov.in/server/api/core/items/5475f41f-6c48-412d-a512-d94ea740d3ae/bundles)
Completed with input: {
  "url": "https://indiacode.gov.in/server/api/core/items/5475f41f-6c48-412d-a512-d94ea740d3ae/bundles",
  "max_length": 20000
}

Fetched [https://indiacode.gov.in/server/api/core/bundles/2f82dadd-7c1f-46d9-b3b5-91e8...](https://indiacode.gov.in/server/api/core/bundles/2f82dadd-7c1f-46d9-b3b5-91e85e96614d/bitstreams)
Completed with input: {
  "url": "https://indiacode.gov.in/server/api/core/bundles/2f82dadd-7c1f-46d9-b3b5-91e85e96614d/bitstreams",
  "max_length": 20000
}

Ran terminal command: $url='https://indiacode.gov.in/server/api/core/bitstreams/2d376c37-a37c-453c-b8b7-6c1821625427/content'; $out="$env:TEMP\regilens-llp-amendment2009.pdf"; curl.exe -sSL -o $out $url; python -c "import io; from pypdf import PdfReader; p=io.open(r'$out','rb'); r=PdfReader(p); out=io.open(r'$env:TEMP\regilens-llp-amendment2009.txt','w',encoding='utf-8'); out.write('\n'.join((x.extract_text() or '') for x in r.pages)); out.close(); print('PAGES',len(r.pages))"

Search for `LLPIN|LLP identification|identification number|number|Rule|rules`

Fetched [https://indiacode.gov.in/server/api/discover/search/objects?query=G.S.R.%2022...](https://indiacode.gov.in/server/api/discover/search/objects?query=G.S.R.%20229\(E\)%20Limited%20Liability%20Partnership%20Rules&size=20)
Completed with input: {
  "url": "https://indiacode.gov.in/server/api/discover/search/objects?query=G.S.R.%20229(E)%20Limited%20Liability%20Partnership%20Rules&size=20",
  "max_length": 20000
}

Fetched [https://indiacode.gov.in/server/api/core/items/7f24fd77-e652-40c8-807e-1db887...](https://indiacode.gov.in/server/api/core/items/7f24fd77-e652-40c8-807e-1db8875e6f75/bundles)
Completed with input: {
  "url": "https://indiacode.gov.in/server/api/core/items/7f24fd77-e652-40c8-807e-1db8875e6f75/bundles",
  "max_length": 20000
}

Fetched [https://indiacode.gov.in/server/api/core/bundles/91d64f7d-f1b7-4a71-bcd3-fba3...](https://indiacode.gov.in/server/api/core/bundles/91d64f7d-f1b7-4a71-bcd3-fba334d1318c/bitstreams)
Completed with input: {
  "url": "https://indiacode.gov.in/server/api/core/bundles/91d64f7d-f1b7-4a71-bcd3-fba334d1318c/bitstreams",
  "max_length": 20000
}

Ran terminal command: $url='https://indiacode.gov.in/server/api/core/bitstreams/a973f5f7-295c-47f3-83a4-169f733ea0d9/content'; $out="$env:TEMP\regilens-llp-amendment2011.pdf"; curl.exe -sSL -o $out $url; python -c "import io; from pypdf import PdfReader; p=io.open(r'$out','rb'); r=PdfReader(p); out=io.open(r'$env:TEMP\regilens-llp-amendment2011.txt','w',encoding='utf-8'); out.write('\n'.join((x.extract_text() or '') for x in r.pages)); out.close(); print('PAGES',len(r.pages))"

Search for `LLPIN|identification|number|Rule|rules`

Fetched [https://indiacode.gov.in/server/api/discover/search/objects?query=FLLPIN&size=20](https://indiacode.gov.in/server/api/discover/search/objects?query=FLLPIN&size=20)
Completed with input: {
  "url": "https://indiacode.gov.in/server/api/discover/search/objects?query=FLLPIN&size=20",
  "max_length": 20000
}

Fetched [https://indiacode.gov.in/server/api/core/items/cf0ff0b1-451a-4c0d-8805-bad11d...](https://indiacode.gov.in/server/api/core/items/cf0ff0b1-451a-4c0d-8805-bad11d3fab11/bundles)
Completed with input: {
  "url": "https://indiacode.gov.in/server/api/core/items/cf0ff0b1-451a-4c0d-8805-bad11d3fab11/bundles",
  "max_length": 20000
}

Fetched [https://indiacode.gov.in/server/api/core/bundles/67b36f48-be17-4cb2-af45-44d3...](https://indiacode.gov.in/server/api/core/bundles/67b36f48-be17-4cb2-af45-44d330c485bf/bitstreams)
Completed with input: {
  "url": "https://indiacode.gov.in/server/api/core/bundles/67b36f48-be17-4cb2-af45-44d330c485bf/bitstreams",
  "max_length": 20000
}

Ran terminal command: $url='https://indiacode.gov.in/server/api/core/bitstreams/67b4c54b-289f-45c5-8225-a517bdf6be1c/content'; $out="$env:TEMP\regilens-llp-amendment2023.pdf"; curl.exe -sSL -o $out $url; python -c "import io; from pypdf import PdfReader; p=io.open(r'$out','rb'); r=PdfReader(p); out=io.open(r'$env:TEMP\regilens-llp-amendment2023.txt','w',encoding='utf-8'); out.write('\n'.join((x.extract_text() or '') for x in r.pages)); out.close(); print('PAGES',len(r.pages))"

Search for `FLLPIN|LLPIN|foreign limited liability|Foreign Limited Liability|identificati...`

Search for `foreign|Foreign|FLLPIN|LLPIN`

Read [](), lines 590 to 610
Completed with input: {
  "path": "C:\\Users\\SOHAMS~1\\AppData\\Local\\Temp\\regilens-llp-amendment2023.txt",
  "view_range": [
    590,
    610
  ]
}

Read [](), lines 660 to 690
Completed with input: {
  "path": "C:\\Users\\SOHAMS~1\\AppData\\Local\\Temp\\regilens-llp-amendment2023.txt",
  "view_range": [
    660,
    690
  ]
}

Search for `incorporation|certificate|registration|LLP identification|identification number`

Read [](), lines 1900 to 1930
Completed with input: {
  "path": "C:\\Users\\SOHAMS~1\\AppData\\Local\\Temp\\regilens-llp-act.txt",
  "view_range": [
    1900,
    1930
  ]
}

Fetched [https://www.bing.com/search?q=%22G.S.R.%20229(E)%22+%22Limited+Liability+Part...](https://www.bing.com/search?q=%22G.S.R.%20229\(E\)%22+%22Limited+Liability+Partnership+Rules%22)
Completed with input: {
  "url": "https://www.bing.com/search?q=%22G.S.R.%20229(E)%22+%22Limited+Liability+Partnership+Rules%22",
  "max_length": 12000
}

Fetched [https://indiacode.gov.in/server/api/discover/search/objects?query=%22G.S.R.%2...](https://indiacode.gov.in/server/api/discover/search/objects?query=%22G.S.R.%20229\(E\)%22&size=20)
Completed with input: {
  "url": "https://indiacode.gov.in/server/api/discover/search/objects?query=%22G.S.R.%20229(E)%22&size=20",
  "max_length": 20000
}

The official India Code API is accessible and provides primary government documents; MCA’s direct PDFs/pages remain blocked. I’ll record both the verified evidence and the access limitations without substituting unofficial sources.

Edit []()

Read [](), lines 1 to 260
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\docs\\mca-specification-evidence.md",
  "view_range": [
    1,
    260
  ]
}

Search for `third-party|blog|code repository|search-result|HTTP 403|Unverified|Partially ...`

Ran terminal command: git status --short --branch; Write-Output 'DOCS_FILES'; Get-ChildItem docs -Force | Select-Object Mode,Length,LastWriteTime,Name | Format-Table -AutoSize

Edit []()

# Milestone 2.4 — Official MCA Specification Verification

## Evidence Document

Created:

[docs/mca-specification-evidence.md]()

## Official Sources Located

### Accessible official government sources

- India Code — Companies (Registration Offices and Fees) Rules, 2014.
- India Code — Limited Liability Partnership Act, 2008.
- India Code — LLP Amendment Rules 2009.
- India Code — LLP Rules 2009 Amendment Rules 2011.
- India Code — LLP Amendment Rules 2023.

These sources were accessed through official India Code REST/API endpoints and original PDF bitstreams.

### MCA sources located but inaccessible

Direct MCA URLs returned HTTP 403:

- Companies Registration Offices and Fees Rules PDF.
- MCA Find CIN.
- MCA Find LLPIN.
- MCA Master Data Services.
- MCA Rules e-books index.
- MCA LLP registration lists for 2011, 2012, and 2014.

## Verified Findings

### CIN

No complete CIN format rule was verified.

Officially accessible text establishes only that:

- A Corporate Identity Number field exists in procedural forms.
- The Companies Registration Offices and Fees Rules document is procedural.
- Rule 10 concerns receipt and examination of applications/e-Forms.

It does not establish:

- Exact length.
- Character offsets.
- Listing-status character.
- State/ROC code.
- Industry/activity code.
- Classification code.
- Year range.
- Registration-number range.
- Checksum.

### LLPIN

No complete LLPIN format rule was verified.

Official accessible text establishes only that:

- The Limited Liability Partnership Act establishes LLP incorporation and registration procedures.
- An LLPIN field exists in official LLP forms.

It does not establish:

- Exact character pattern.
- Separator requirement.
- Series meaning.
- Numeric-segment meaning.
- Leading-zero behavior.
- Checksum.

### FLLPIN

The 2023 official LLP amendment source partially verifies that:

- FLLPIN is listed as a separate corporate-body identification option.
- It is distinct from LLPIN in the form field options.

Its format remains unverified.

## Unverified Rules

The evidence ledger explicitly leaves unresolved:

- CIN length and offsets.
- `L`/`U` listing status.
- State/ROC mappings.
- Industry/activity mappings.
- Company classification mappings.
- Incorporation-year range.
- Registration-number range and padding.
- Checksum logic.
- LLPIN exact pattern.
- LLPIN series semantics.
- LLPIN leading-zero behavior.
- FLLPIN format.
- Historical format changes.

## Recommended Implementation Boundaries

RegiLens may retain current structural patterns as provisional assumptions.

It must not claim:

- Official code mappings.
- Official year ranges.
- Official checksum behavior.
- MCA registration.
- Company existence.
- Active status.

Structural validity must remain clearly distinguished from registration verification.

## Source-Quality Handling

The document:

- Uses official India Code and MCA source URLs.
- Does not present third-party websites, blogs, code repositories, or search snippets as official proof.
- Records HTTP 403 limitations.
- Records access date: 2026-12-29.
- Explicitly marks inaccessible evidence as unverified.

## Application Code

No application source code was modified.

The only milestone file created was:

[docs/mca-specification-evidence.md]()

## Git Status

- Branch: `master`
- No commits.
- All project files remain untracked.
- `docs/` is present with the evidence document.
- No commit or deployment was performed.

User: # Milestone 2.5 — Evidence-Based Validation Policy

We have completed the initial MCA specification research and created:

`docs/mca-specification-evidence.md`

Read this document completely before making changes.

## Objective

Align RegiLens's validation engine and user-facing results with the evidence actually established by official sources.

The current CIN and LLPIN patterns are provisional implementation assumptions, not verified MCA specifications.

We must not communicate provisional pattern matches as officially established structural validity.

## Phase 1 — Inspect before editing

Inspect:

- `docs/mca-specification-evidence.md`
- Domain result types and validation contracts
- CIN validator and decoder
- LLPIN validator
- Identifier classifier
- Batch orchestration
- Result components and UI wording
- Relevant unit and component tests

Report the current behaviour and identify every location where the implementation or UI implies more certainty than the evidence supports.

Do not modify files during this phase.

## Phase 2 — Establish the validation policy

Use these evidence boundaries:

### CIN

- The current 21-character pattern is provisional.
- Do not claim its positions or character restrictions are officially verified.
- Do not introduce state, ROC, industry, classification, year-range, checksum, or registration-number semantic rules without authoritative evidence.
- Existing raw field extraction may remain, but clearly label the extracted segments as provisional interpretations.

### LLPIN

- The current `AAA-1234` pattern is provisional.
- Do not claim the separator, series, or numeric segment rules are officially established.
- Do not invent series meanings or numeric range restrictions.
- Preserve leading zeros.

### FLLPIN

- Treat it as distinct from LLPIN based on the limited official form evidence.
- Do not invent a format, classifier, or validation pattern.
- Preserve the unsupported-format behaviour unless stronger official evidence is found.

### Registration verification

- Pattern matching must never imply MCA registration or active status.
- Do not introduce simulated registration verification or fabricated MCA responses.

## Phase 3 — Implementation changes

After reporting the inspection findings, implement the smallest justified changes.

1. Make validation outcomes explicitly distinguish:
   - Candidate matches provisional pattern.
   - Candidate does not match provisional pattern.
   - Unsupported or unrecognized identifier format.
2. Ensure the domain types do not allow contradictory states.
3. Update result labels, descriptions, and error wording.
4. Clearly communicate that official format compliance and MCA registration have not been verified.
5. Retain raw decoded CIN segments only where their provisional nature is made clear.
6. Ensure batch processing, duplicate tracking, original input preservation, and line-number traceability continue working.
7. Do not add semantic mappings or new validation rules without evidence.

Avoid broad architectural rewrites. Preserve the existing architecture and dependencies.

## Phase 4 — Tests

Add or update tests covering:

- CIN candidates matching and not matching the provisional pattern.
- LLPIN candidates matching and not matching the provisional pattern.
- Unsupported FLLPIN handling.
- Unknown identifiers.
- Duplicate traceability.
- Blank lines and original input preservation.
- Result status and user-facing wording.
- Direct decoder safety.
- No result implying MCA registration or active status.

Update existing tests rather than duplicating them unnecessarily.

## Phase 5 — Quality verification

Run the complete existing project checks:

- `format:check`
- `typecheck`
- `lint`
- `test -- --reporter=verbose`
- `build`

Report exact command results and test counts.

Do not claim success for a command that did not complete successfully.

## Phase 6 — Documentation

Update the relevant documentation to explain:

- What the current engine actually validates.
- Which rules remain provisional.
- What the product cannot verify.
- Why pattern matching does not establish MCA registration.

Keep `docs/mca-specification-evidence.md` as the research evidence ledger. Do not rewrite its conclusions to make the implementation appear more authoritative.

## Constraints

- No invented MCA rules.
- No third-party source promoted to official evidence.
- No live MCA integration.
- No unnecessary dependencies.
- No UI redesign or visual-polish work in this milestone.
- No Git commit or deployment.
- Do not print `.env` contents or secrets.

## Final report

Provide:

1. Inspection findings.
2. Files changed and why.
3. Validation policy implemented.
4. Tests added/updated.
5. Exact test and quality-check results.
6. Remaining limitations.
7. Any decisions requiring my approval.

Stop if implementation requires a rule not supported by the evidence ledger. Explain the uncertainty instead of guessing.
:::

Copilot: I’ll read the evidence ledger completely and audit every result/status/UI implication before making the smallest evidence-aligned changes.

Read [](), lines 1 to 260
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\docs\\mca-specification-evidence.md",
  "view_range": [
    1,
    260
  ]
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\src\\domain\\types.ts"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\src\\cin\\cin-types.ts"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\src\\cin\\validate-cin.ts"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\src\\cin\\decode-cin.ts"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\src\\llpin\\llpin-types.ts"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\src\\llpin\\validate-llpin.ts"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\src\\input\\classify-identifier-type.ts"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\src\\results\\orchestrate-identifiers.ts"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\src\\components\\ParsedIdentifiersPanel.tsx"
}

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\src\\app\\App.tsx"
}

Search for `STRUCTURALLY_VALID|STRUCTURALLY_INVALID|UNSUPPORTED_FORMAT|UNKNOWN_IDENTIFIER...`

The evidence ledger confirms the main risk: every current `STRUCTURALLY_VALID` label presents a provisional pattern match as official structural validity. I’ll replace that terminology with explicit provisional-pattern statuses and relabel decoded segments accordingly.

Read []()
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\README.md"
}

Search for `STRUCTURALLY_VALID|STRUCTURALLY_INVALID|structural validation|MCA registration`

Search for `STRUCTURALLY_VALID|STRUCTURALLY_INVALID|structurally valid|Structural validat...`

Search for `STRUCTURALLY_VALID|STRUCTURALLY_INVALID|structurally valid|official format|va...`

Edit [](), [](), [](), [](), [](), [](), [](), [](), [](), []()

Edit [](), [](), [](), [](), []()

Search for `STRUCTURALLY_VALID|STRUCTURALLY_INVALID`

Search for `structurally valid|Structural validation|official format example|valid CIN|va...`

Search for `interpretationStatus`

Search for `PROVISIONAL_PATTERN_MATCH|PROVISIONAL_PATTERN_MISMATCH`

Read [](), lines 30 to 180
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\tests\\cin\\validate-cin.test.ts",
  "view_range": [
    30,
    180
  ]
}

Read [](), lines 15 to 145
Completed with input: {
  "path": "C:\\Users\\SOHAM SANIKA\\OneDrive\\Desktop\\RegiLens\\tests\\llpin\\validate-llpin.test.ts",
  "view_range": [
    15,
    145
  ]
}

Edit [](), [](), [](), [](), []()

Edit []()

Ran terminal command: npm run format

Ran terminal command: npm run typecheck

Ran terminal command: npm run lint

Ran terminal command: npm run test -- --reporter=verbose

Edit []()

Ran terminal command: npm run test -- --reporter=verbose

Edit []()

Ran terminal command: npm run test -- --reporter=verbose

The evidence-aligned statuses and wording are implemented. I’ll run the complete five-check verification from the final source state and inspect the worktree.

Ran terminal command: npm run test -- --reporter=verbose

Ran terminal command: npm run format:check

Ran terminal command: npm run typecheck

Ran terminal command: npm run build

Ran terminal command: npm run lint

Ran terminal command: npm run format

Ran terminal command: npm run test -- --reporter=verbose

Ran terminal command: npm run format:check

Ran terminal command: npm run typecheck

Ran terminal command: npm run build

Ran terminal command: npm run lint

Ran terminal command: git status --short --branch; Write-Output 'UNTRACKED_FILES'; git ls-files --others --exclude-standard | Sort-Object

Search for `STRUCTURALLY_VALID|STRUCTURALLY_INVALID`

Search for `Provisional pattern matching only|Official format compliance|Candidate matche...`

Search for `interpretationStatus|PROVISIONAL_PATTERN_MATCH|PROVISIONAL_PATTERN_MISMATCH`

# Milestone 2.5 — Evidence-Based Validation Policy

## Inspection Findings

Before changes:

- `STRUCTURALLY_VALID` and `STRUCTURALLY_INVALID` implied official structural validity.
- CIN and LLPIN validators described provisional patterns as exact required formats.
- Decoded CIN/LLPIN segments lacked an explicit provisional-interpretation label.
- UI wording did not say official format compliance was unverified.
- README described the UI as parser-only and used “structural validation” terminology.
- Domain unions allowed some status/type combinations that were not conceptually valid.

## Files Changed

### Domain and validators

- [src/domain/types.ts]()
- [src/cin/cin-types.ts]()
- [src/cin/validate-cin.ts]()
- [src/cin/decode-cin.ts]()
- [src/llpin/llpin-types.ts]()
- [src/llpin/validate-llpin.ts]()
- [src/results/orchestrate-identifiers.ts]()

### UI and documentation

- [src/app/App.tsx]()
- [src/components/ParsedIdentifiersPanel.tsx]()
- [README.md]()

### Tests

- [tests/cin/validate-cin.test.ts]()
- [tests/llpin/validate-llpin.test.ts]()
- [tests/results/batch-validation.test.ts]()
- [tests/results/orchestrate-identifiers.test.ts]()
- [tests/components/ParsedIdentifiersPanel.test.ts]()

## Validation Policy Implemented

### New result statuses

- `PROVISIONAL_PATTERN_MATCH`
- `PROVISIONAL_PATTERN_MISMATCH`
- `UNSUPPORTED_FORMAT`
- `UNKNOWN_IDENTIFIER_TYPE`

These statuses explicitly distinguish provisional pattern matching from official format compliance.

### CIN

- Current 21-character pattern remains provisional.
- Error wording now says “candidate does not match the provisional pattern.”
- Raw segments are marked `interpretationStatus: 'PROVISIONAL'`.
- Mapping status remains `UNVERIFIED`.
- No state, ROC, industry, classification, year-range, checksum, or registration semantics were added.

### LLPIN

- Current `AAA-1234` pattern remains provisional.
- Hyphenless candidates remain explicitly unsupported.
- Leading zeros remain preserved.
- No series or numeric-range semantics were added.

### FLLPIN

- FLLPIN remains separate and unsupported.
- No format or classifier was invented.

### UI wording

The application now states:

> Provisional pattern matching only. Official format compliance, MCA registration, company existence, and active status have not been verified.

Results display:

- Candidate matches provisional pattern.
- Candidate does not match provisional pattern.
- Unsupported format.
- Unknown identifier type.
- Provisional decoded segments.
- Mapping status as unverified.

## Tests

Updated coverage includes:

- CIN provisional pattern matches and mismatches.
- LLPIN provisional pattern matches and mismatches.
- Unsupported FLLPIN behavior.
- Unknown identifiers.
- Direct malformed decoder calls.
- Result-status wording.
- UI caveat and provisional decoded-segment wording.
- Duplicate and blank-line traceability.
- Mixed valid, invalid, unsupported, and unknown batches.

Final test result:

- 7 test files passed.
- 88 tests passed.
- 0 failed.

## Quality Checks

| Command | Result |
|---|---|
| `npm run format:check` | Passed |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed |
| `npm run test -- --reporter=verbose` | Passed — 88/88 |
| `npm run build` | Passed |

A formatting issue in the component test was corrected before the final check.

## Remaining Limitations

- Official CIN/LLPIN format rules remain unverified.
- Semantic code mappings remain unimplemented.
- FLLPIN format remains unverified.
- No live MCA registration or active-status verification exists.
- Pattern matching must not be interpreted as official format compliance.

## Git Status

- Branch: `master`
- No commits.
- All project files remain untracked.
- No deployment or commit was performed.

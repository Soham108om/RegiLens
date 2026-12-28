# MCA Identifier Specification Evidence Ledger

**Research date:** 2026-12-29
**Scope:** CIN, LLPIN, and FLLPIN structural, semantic, and registration-verification boundaries
**Status:** Evidence-ledger draft for implementation review

## Purpose

This document records only official government evidence consulted for RegiLens. It does not
convert third-party explanations or repeated examples into official rules.

The key result is that the current repository has:

- A provisional CIN character-position pattern.
- A provisional LLPIN displayed pattern.
- No official evidence establishing code mappings, year ranges, checksum logic, or FLLPIN format.

Those provisional patterns are implementation assumptions, not verified MCA specifications.

## Confidence labels

- **Verified:** Direct official text establishes the rule.
- **Partially verified:** Official text establishes a limited fact, but not the complete rule.
- **Unverified:** No directly accessible official text establishes the rule.

## Validation levels

### 1. Structural validation

Checks only:

- Character count.
- Character positions.
- Character classes.
- Separator positions.

Structural validity does not prove that an identifier exists in MCA records.

### 2. Semantic validation

Checks whether extracted segments have documented meanings or permitted values, such as:

- State/ROC code.
- Industry/activity code.
- Company classification.
- Incorporation-year range.
- LLPIN series rules.

Semantic validation requires official code tables or a complete official specification.

### 3. Registration verification

Checks whether the identifier:

- Exists in MCA records.
- Is currently active, struck off, converted, dissolved, or otherwise statused.

This requires a live MCA or other authoritative registration-data integration. RegiLens does not
currently perform registration verification.

## Official source inventory

| Source                                                                  | Authority                        | Direct URL                                                                                       | Access result                                                              |
| ----------------------------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| Companies (Registration Offices and Fees) Rules, 2014 — India Code item | India Code / Government of India | https://indiacode.gov.in/items/497e85e3-ada8-40be-aae9-1a4761ba69f3                              | Item metadata and official PDF were accessible through India Code REST API |
| Companies (Registration Offices and Fees) Rules, 2014 — original PDF    | India Code / Government of India | https://indiacode.gov.in/server/api/core/bitstreams/37f98e6f-5359-4252-80fe-046fe82474cd/content | Accessible                                                                 |
| Limited Liability Partnership Act, 2008 — India Code item               | India Code / Government of India | https://indiacode.gov.in/act/cd2202d9-0e72-408b-8ae3-d86e2dfaf968/sections                       | Accessible through India Code REST/API                                     |
| Limited Liability Partnership Act, 2008 — original PDF                  | India Code / Government of India | https://indiacode.gov.in/server/api/core/bitstreams/4c276fd9-58d3-4f10-9ba1-760d41f74b43/content | Accessible                                                                 |
| LLP Amendment Rules 2009 — official India Code item                     | India Code / Government of India | https://indiacode.gov.in/server/api/core/items/5475f41f-6c48-412d-a512-d94ea740d3ae              | Accessible through India Code REST/API                                     |
| LLP Amendment Rules 2009 — original PDF                                 | India Code / Government of India | https://indiacode.gov.in/server/api/core/bitstreams/2d376c37-a37c-453c-b8b7-6c1821625427/content | Accessible                                                                 |
| LLP Rules 2009 Amendment Rules 2011 — official India Code item          | India Code / Government of India | https://indiacode.gov.in/server/api/core/items/7f24fd77-e652-40c8-807e-1db8875e6f75              | Accessible through India Code REST/API                                     |
| LLP Rules 2009 Amendment Rules 2011 — original PDF                      | India Code / Government of India | https://indiacode.gov.in/server/api/core/bitstreams/a973f5f7-295c-47f3-83a4-169f733ea0d9/content | Accessible                                                                 |
| LLP Amendment Rules 2023 — official India Code item                     | India Code / Government of India | https://indiacode.gov.in/server/api/core/items/cf0ff0b1-451a-4c0d-8805-bad11d3fab11              | Accessible through India Code REST/API                                     |
| LLP Amendment Rules 2023 — original PDF                                 | India Code / Government of India | https://indiacode.gov.in/server/api/core/bitstreams/67b4c54b-289f-45c5-8225-a517bdf6be1c/content | Accessible                                                                 |
| MCA Companies Registration Offices and Fees Rules PDF                   | Ministry of Corporate Affairs    | https://www.mca.gov.in/Ministry/pdf/CompaniesRegistrationOfficeFeesRules2014.pdf                 | HTTP 403                                                                   |
| MCA Find CIN service                                                    | Ministry of Corporate Affairs    | https://www.mca.gov.in/mcafoportal/findCIN.do                                                    | HTTP 403                                                                   |
| MCA Find LLPIN service                                                  | Ministry of Corporate Affairs    | https://www.mca.gov.in/mcafoportal/findLLPIN.do                                                  | HTTP 403                                                                   |
| MCA Master Data Services                                                | Ministry of Corporate Affairs    | https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html                            | HTTP 403                                                                   |
| MCA Rules e-books index                                                 | Ministry of Corporate Affairs    | https://www.mca.gov.in/content/mca/global/en/acts-rules/ebooks/rules.html                        | HTTP 403                                                                   |
| MCA LLP registration list 2011                                          | Ministry of Corporate Affairs    | https://www.mca.gov.in/Ministry/pdf/List_of_LLPs-2011.pdf                                        | HTTP 403                                                                   |
| MCA LLP registration list 2012                                          | Ministry of Corporate Affairs    | https://www.mca.gov.in/Ministry/pdf/llpreg_2012.pdf                                              | HTTP 403                                                                   |
| MCA LLP registration list 2014                                          | Ministry of Corporate Affairs    | https://www.mca.gov.in/Ministry/pdf/List_of_LLPs_2014.pdf                                        | HTTP 403                                                                   |

**Access date for all URLs:** 2026-12-29.

## Evidence ledger

### CIN

| Rule                                      | Source                                                | URL                                                                                              | Authority                        | Evidence                                                                                                                                                            | Location                                   | Conclusion     | Implementation impact                                                                                                                          |
| ----------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------ | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| CIN exact total length                    | Companies (Registration Offices and Fees) Rules, 2014 | https://indiacode.gov.in/server/api/core/bitstreams/37f98e6f-5359-4252-80fe-046fe82474cd/content | India Code / Government of India | The source is a procedural rules document. Rule 10 concerns receipt and examination of applications/e-Forms/documents; it does not state a 21-character CIN format. | Rule 10, paragraph (1)                     | **Unverified** | Do not claim that 21 characters is an official MCA rule. Current code may retain the provisional pattern only as an implementation assumption. |
| CIN field positions                       | Companies (Registration Offices and Fees) Rules, 2014 | https://indiacode.gov.in/server/api/core/bitstreams/37f98e6f-5359-4252-80fe-046fe82474cd/content | India Code / Government of India | The source refers to a Corporate identity number in form fields but gives no character-position specification.                                                      | Form field references, including item 3(a) | **Unverified** | Do not present field offsets as official.                                                                                                      |
| Listing-status character                  | Companies (Registration Offices and Fees) Rules, 2014 | https://indiacode.gov.in/server/api/core/bitstreams/37f98e6f-5359-4252-80fe-046fe82474cd/content | India Code / Government of India | No listing-status character or `L`/`U` rule is stated.                                                                                                              | No relevant rule located                   | **Unverified** | Do not restrict position 1 to `L` or `U` as an official rule.                                                                                  |
| Industry/activity code                    | Companies (Registration Offices and Fees) Rules, 2014 | https://indiacode.gov.in/server/api/core/bitstreams/37f98e6f-5359-4252-80fe-046fe82474cd/content | India Code / Government of India | No industry/activity code table or segment definition is stated.                                                                                                    | No relevant rule located                   | **Unverified** | Do not map or validate industry codes.                                                                                                         |
| State/ROC code                            | Companies (Registration Offices and Fees) Rules, 2014 | https://indiacode.gov.in/server/api/core/bitstreams/37f98e6f-5359-4252-80fe-046fe82474cd/content | India Code / Government of India | No state/ROC code table or complete coverage is stated.                                                                                                             | No relevant rule located                   | **Unverified** | Do not map or validate state/ROC codes.                                                                                                        |
| Incorporation year                        | Companies (Registration Offices and Fees) Rules, 2014 | https://indiacode.gov.in/server/api/core/bitstreams/37f98e6f-5359-4252-80fe-046fe82474cd/content | India Code / Government of India | No year-position rule or allowed range is stated.                                                                                                                   | No relevant rule located                   | **Unverified** | Do not impose a year range.                                                                                                                    |
| Company classification                    | Companies (Registration Offices and Fees) Rules, 2014 | https://indiacode.gov.in/server/api/core/bitstreams/37f98e6f-5359-4252-80fe-046fe82474cd/content | India Code / Government of India | No company-classification code table or meanings are stated.                                                                                                        | No relevant rule located                   | **Unverified** | Do not map or validate classifications.                                                                                                        |
| Registration number                       | Companies (Registration Offices and Fees) Rules, 2014 | https://indiacode.gov.in/server/api/core/bitstreams/37f98e6f-5359-4252-80fe-046fe82474cd/content | India Code / Government of India | The source refers to a CIN in form fields but does not define a six-digit registration-number segment or range.                                                     | Form field references                      | **Unverified** | Do not impose zero-padding, range, or all-zero rules.                                                                                          |
| Checksum or additional validation         | Companies (Registration Offices and Fees) Rules, 2014 | https://indiacode.gov.in/server/api/core/bitstreams/37f98e6f-5359-4252-80fe-046fe82474cd/content | India Code / Government of India | No checksum or additional validation rule is stated.                                                                                                                | No relevant rule located                   | **Unverified** | Do not implement checksum logic.                                                                                                               |
| Current MCA registration or active status | MCA Find CIN service                                  | https://www.mca.gov.in/mcafoportal/findCIN.do                                                    | Ministry of Corporate Affairs    | The source is a registration lookup service, but direct content was inaccessible.                                                                                   | MCA service page                           | **Unverified** | Do not claim MCA registration or active status.                                                                                                |

### LLPIN

| Rule                                      | Source                                  | URL                                                                                              | Authority                        | Evidence                                                                                           | Location                               | Conclusion     | Implementation impact                                                                                 |
| ----------------------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------ | -------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------- | -------------- | ----------------------------------------------------------------------------------------------------- |
| LLPIN exact displayed pattern             | MCA LLP registration lists              | https://www.mca.gov.in/Ministry/pdf/List_of_LLPs-2011.pdf                                        | Ministry of Corporate Affairs    | The direct PDF was inaccessible. No official text could be captured.                               | MCA official PDF                       | **Unverified** | Keep the current `AAA-1234` pattern only as a provisional implementation assumption.                  |
| LLPIN separator                           | MCA LLP registration lists              | https://www.mca.gov.in/Ministry/pdf/llpreg_2012.pdf                                              | Ministry of Corporate Affairs    | The direct PDF was inaccessible. No official separator rule could be captured.                     | MCA official PDF                       | **Unverified** | Continue rejecting hyphenless input as unsupported until official evidence establishes normalization. |
| LLPIN three-letter series meaning         | Limited Liability Partnership Act, 2008 | https://indiacode.gov.in/server/api/core/bitstreams/4c276fd9-58d3-4f10-9ba1-760d41f74b43/content | India Code / Government of India | The Act establishes LLP incorporation and registration but does not define LLPIN series semantics. | Sections 11–14 and Schedule provisions | **Unverified** | Do not assign meaning to the series.                                                                  |
| LLPIN numeric segment meaning             | Limited Liability Partnership Act, 2008 | https://indiacode.gov.in/server/api/core/bitstreams/4c276fd9-58d3-4f10-9ba1-760d41f74b43/content | India Code / Government of India | The Act does not define a numeric segment or range.                                                | Sections 11–14                         | **Unverified** | Do not impose registration-number range rules.                                                        |
| LLPIN leading-zero behavior               | MCA LLP registration lists              | https://www.mca.gov.in/Ministry/pdf/List_of_LLPs_2014.pdf                                        | Ministry of Corporate Affairs    | The direct PDF was inaccessible. No official leading-zero rule could be captured.                  | MCA official PDF                       | **Unverified** | Preserve leading zeros in structural handling without claiming official range behavior.               |
| LLPIN series rules                        | LLP Rules 2009 amendment sources        | https://indiacode.gov.in/server/api/core/bitstreams/2d376c37-a37c-453c-b8b7-6c1821625427/content | India Code / Government of India | The 2009 amendment changes rule 32 and does not establish LLPIN series rules.                      | Amendment rule 2                       | **Unverified** | Do not implement series restrictions.                                                                 |
| LLPIN checksum or additional validation   | LLP Rules 2009 amendment sources        | https://indiacode.gov.in/server/api/core/bitstreams/a973f5f7-295c-47f3-83a4-169f733ea0d9/content | India Code / Government of India | The 2011 amendment changes DPIN and rule 10 but does not establish an LLPIN checksum.              | Amendment rules 1–3                    | **Unverified** | Do not implement checksum logic.                                                                      |
| Current MCA registration or active status | MCA Find LLPIN service                  | https://www.mca.gov.in/mcafoportal/findLLPIN.do                                                  | Ministry of Corporate Affairs    | The source is a registration lookup service, but direct content was inaccessible.                  | MCA service page                       | **Unverified** | Do not claim MCA registration or active status.                                                       |

### FLLPIN

| Rule                                     | Source                   | URL                                                                                              | Authority                        | Evidence                                                                                                                         | Location                                            | Conclusion             | Implementation impact                          |
| ---------------------------------------- | ------------------------ | ------------------------------------------------------------------------------------------------ | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ---------------------- | ---------------------------------------------- |
| FLLPIN is a distinct identifier category | LLP Amendment Rules 2023 | https://indiacode.gov.in/server/api/core/bitstreams/67b4c54b-289f-45c5-8225-a517bdf6be1c/content | India Code / Government of India | The official form text lists `LLPIN/ CIN/ FCRN/ FLLPIN/ Other Identification Number` as separate options.                        | Form field for corporate body identification number | **Partially verified** | Treat FLLPIN as separate from LLPIN.           |
| FLLPIN exact format                      | LLP Amendment Rules 2023 | https://indiacode.gov.in/server/api/core/bitstreams/67b4c54b-289f-45c5-8225-a517bdf6be1c/content | India Code / Government of India | The source establishes FLLPIN as a form option but does not define character count, positions, separator, or allowed characters. | Same form field                                     | **Unverified**         | Do not invent an FLLPIN pattern or classifier. |
| FLLPIN relationship to LLPIN             | LLP Amendment Rules 2023 | https://indiacode.gov.in/server/api/core/bitstreams/67b4c54b-289f-45c5-8225-a517bdf6be1c/content | India Code / Government of India | The form lists FLLPIN separately from LLPIN, but does not define the relationship or format.                                     | Same form field                                     | **Partially verified** | Keep FLLPIN distinct and unsupported.          |

## Historical-format review

No official source located in this research establishes a historical CIN or LLPIN format
transition.

The official sources consulted include:

- Companies (Registration Offices and Fees) Rules, 2014.
- LLP Act, 2008.
- LLP Amendment Rules 2009.
- LLP Rules 2009 Amendment Rules 2011.
- LLP Amendment Rules 2023.

None of these sources establishes a historical format change for CIN or LLPIN.

**Conclusion:** Historical format changes remain unverified.

## Unresolved rules and required evidence

| Rule                                | Missing evidence                                                       | Required official source                                                           | Current decision                               |
| ----------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------- |
| CIN exact length and offsets        | Complete official identifier-format text                               | MCA/India Code primary rule or official MCA form instruction kit with exact format | Keep current pattern provisional               |
| CIN listing-status character        | Official allowed values and meanings                                   | MCA primary specification or official code table                                   | Do not enforce `L`/`U` as verified             |
| CIN state/ROC coverage              | Complete official code table                                           | MCA/ROC code table or official master-data documentation                           | Do not map codes                               |
| CIN industry/activity coverage      | Complete official code table                                           | MCA official industry/activity code table                                          | Do not map codes                               |
| CIN company classification coverage | Complete official code table                                           | MCA official classification code table                                             | Do not map codes                               |
| CIN year range                      | Official permitted range and historical limitations                    | MCA primary specification or official rule                                         | Do not impose range                            |
| CIN registration-number rules       | Official length/range/zero-padding rules                               | MCA primary specification or official form instruction kit                         | Do not impose range rules                      |
| CIN checksum                        | Official checksum or hidden validation rule                            | MCA primary specification or official validation documentation                     | Do not implement checksum                      |
| LLPIN exact pattern                 | Official character-count, separator, and position rule                 | MCA primary specification or official form instruction kit                         | Keep current pattern provisional               |
| LLPIN series rules                  | Official allowed series or meaning table                               | MCA official series specification                                                  | Do not map series                              |
| LLPIN leading-zero behavior         | Official range and leading-zero rule                                   | MCA primary specification or official form instruction kit                         | Preserve leading zeros without semantic claims |
| FLLPIN format                       | Official character count, positions, separator, and allowed characters | MCA primary specification or official form instruction kit                         | Do not detect or validate FLLPIN               |
| Historical formats                  | Official format-change documentation                                   | MCA circulars, notifications, or rules with effective dates                        | Do not assume history                          |

## Source-quality review

### Accepted as official

- India Code item metadata and REST API.
- India Code original PDF bitstreams.
- MCA direct URLs identified for MCA pages and PDFs.

### Not accepted as official proof

- Third-party blogs.
- Third-party articles.
- Code repositories.
- Search-result snippets.
- Repeated online claims.

### Source relevance limits

- The Companies (Registration Offices and Fees) Rules, 2014 source is procedural. It does not
  establish a complete CIN format.
- The LLP Act establishes incorporation and registration procedures. It does not establish an
  LLPIN format.
- LLP amendment sources establish procedural changes and form fields. They do not establish
  LLPIN or FLLPIN character patterns.
- MCA registration lookup services would verify registration status, not identifier structure.

## Access limitations

The following direct MCA URLs returned HTTP 403 during research:

- Companies Registration Offices and Fees Rules PDF.
- MCA Find CIN.
- MCA Find LLPIN.
- MCA Master Data Services.
- MCA Rules e-books index.
- MCA LLP registration lists for 2011, 2012, and 2014.

The principal G.S.R. 229(E), dated 1 April 2009, was not directly located in the India Code
repository. The 2011 amendment source references that notification by number and date, but the
reference is not a substitute for the principal rule text.

Because the direct MCA content could not be retrieved:

- No official MCA-format rule was inferred from search snippets.
- No unofficial source was substituted.
- No official code table was recorded.
- No FLLPIN format was invented.

## Recommended implementation boundaries

### Safe current implementation

RegiLens can safely:

- Validate a provisional character pattern for a candidate CIN.
- Validate a provisional `AAA-1234` candidate LLPIN pattern.
- Extract raw CIN fields.
- Extract raw LLPIN fields.
- Return specific structural errors.
- Mark mappings as unverified.
- Distinguish structural validity from registration verification.

### Must remain unimplemented

RegiLens must not implement:

- Complete listing-status rules.
- State/ROC mappings.
- Industry/activity mappings.
- Company-classification mappings.
- Incorporation-year ranges.
- LLPIN series semantics.
- FLLPIN format detection.
- Checksum logic.
- Current MCA registration or active status.

### Required wording

Use wording such as:

- “Structurally valid.”
- “Mapping unverified.”
- “MCA registration and active status have not been verified.”

Do not use:

- “Registered.”
- “Active.”
- “Valid MCA identifier.”
- “Verified company.”

## Research conclusion

The official government sources located establish the existence of CIN and LLPIN fields and
procedural registration services, but they do not currently provide a complete, directly
accessible identifier-format specification for RegiLens.

The safest specification is therefore:

- Structural patterns remain provisional.
- Semantic mappings remain unimplemented.
- Registration verification remains outside scope.
- FLLPIN remains a distinct unsupported category until official format evidence is available.

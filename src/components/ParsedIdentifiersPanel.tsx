import { useMemo, useState, type ReactNode } from 'react'
import type { IdentifierAnalysisResult, ParseIdentifiersResult } from '../domain/types'
import { ResultFilters, type ResultFilter } from './ResultFilters'

interface ParsedIdentifiersPanelProps {
  parsedInput: ParseIdentifiersResult
  analysis: readonly IdentifierAnalysisResult[]
}

export function ParsedIdentifiersPanel({ parsedInput, analysis }: ParsedIdentifiersPanelProps) {
  const [activeFilter, setActiveFilter] = useState<ResultFilter>('ALL')
  const filteredAnalysis = useMemo(
    () =>
      activeFilter === 'ALL'
        ? analysis
        : analysis.filter(({ validationStatus }) => validationStatus === activeFilter),
    [activeFilter, analysis],
  )
  const counts: Record<ResultFilter, number> = {
    ALL: analysis.length,
    PROVISIONAL_PATTERN_MATCH: analysis.filter(
      ({ validationStatus }) => validationStatus === 'PROVISIONAL_PATTERN_MATCH',
    ).length,
    PROVISIONAL_PATTERN_MISMATCH: analysis.filter(
      ({ validationStatus }) => validationStatus === 'PROVISIONAL_PATTERN_MISMATCH',
    ).length,
    UNSUPPORTED_FORMAT: analysis.filter(
      ({ validationStatus }) => validationStatus === 'UNSUPPORTED_FORMAT',
    ).length,
    UNKNOWN_IDENTIFIER_TYPE: analysis.filter(
      ({ validationStatus }) => validationStatus === 'UNKNOWN_IDENTIFIER_TYPE',
    ).length,
  }

  return (
    <section className="results-card" aria-labelledby="parsed-identifiers-title">
      <div className="results-card__header">
        <div>
          <p className="section-kicker">Validation Results</p>
          <h2 id="parsed-identifiers-title">Identifier review</h2>
          <p role="status" aria-live="polite" aria-atomic="true">
            {analysis.length} identifier
            {analysis.length === 1 ? '' : 's'} processed.
          </p>
          <p className="results-card__ignored">
            Ignored blank line
            {parsedInput.ignoredBlankLines.length === 1 ? '' : 's'}:{' '}
            {parsedInput.ignoredBlankLines.length === 0
              ? 'none'
              : parsedInput.ignoredBlankLines.join(', ')}
          </p>
        </div>
        <ResultFilters activeFilter={activeFilter} counts={counts} onChange={setActiveFilter} />
      </div>

      {filteredAnalysis.length > 0 ? (
        <div
          className="table-wrapper"
          role="region"
          aria-label="Validation results table"
          tabIndex={0}
        >
          <table>
            <thead>
              <tr>
                <th scope="col">Line</th>
                <th scope="col">Original</th>
                <th scope="col">Normalized</th>
                <th scope="col">Type</th>
                <th scope="col">Status</th>
                <th scope="col">Errors</th>
                <th scope="col">Decoded fields</th>
                <th scope="col">Duplicate</th>
              </tr>
            </thead>
            <tbody>
              {filteredAnalysis.map((identifier) => (
                <tr key={identifier.lineNumber}>
                  <td>{identifier.lineNumber}</td>
                  <td>{identifier.originalValue}</td>
                  <td>{identifier.normalizedValue}</td>
                  <td>{identifier.identifierType}</td>
                  <td>
                    <span
                      className={`status-badge ${getStatusBadgeClass(
                        identifier.validationStatus,
                      )}`}
                    >
                      {formatStatus(identifier.validationStatus)}
                    </span>
                  </td>
                  <td>
                    {identifier.errors.length === 0 ? (
                      'None'
                    ) : (
                      <ul>
                        {identifier.errors.map((error, index) => (
                          <li key={`${error.code}-${index}`}>{error.message}</li>
                        ))}
                      </ul>
                    )}
                  </td>
                  <td>{renderDecodedInformation(identifier)}</td>
                  <td>
                    {identifier.duplicate.isDuplicate
                      ? `First seen on line ${identifier.duplicate.firstOccurrenceLineNumber}`
                      : 'No'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>{analysis.length === 0 ? 'No non-empty identifiers were parsed.' : 'No results match this filter.'}</p>
      )}
    </section>
  )
}

function getStatusBadgeClass(status: IdentifierAnalysisResult['validationStatus']): string {
  switch (status) {
    case 'PROVISIONAL_PATTERN_MATCH':
      return 'status-badge--match'
    case 'PROVISIONAL_PATTERN_MISMATCH':
      return 'status-badge--mismatch'
    case 'UNSUPPORTED_FORMAT':
      return 'status-badge--unsupported'
    case 'UNKNOWN_IDENTIFIER_TYPE':
      return 'status-badge--unknown'
  }
}

function formatStatus(status: IdentifierAnalysisResult['validationStatus']): string {
  switch (status) {
    case 'PROVISIONAL_PATTERN_MATCH':
      return 'Valid'
    case 'PROVISIONAL_PATTERN_MISMATCH':
      return 'Invalid'
    case 'UNSUPPORTED_FORMAT':
      return 'Unsupported format'
    case 'UNKNOWN_IDENTIFIER_TYPE':
      return 'Unknown identifier type'
  }
}

function renderDecodedInformation(identifier: IdentifierAnalysisResult): ReactNode {
  if (identifier.decodedInformation === null) {
    return 'Not available'
  }

  if (identifier.decodedInformation.identifierType === 'CIN') {
    const decoded = identifier.decodedInformation
    return (
      <dl>
        <dt>Listing status</dt>
        <dd>{decoded.listingStatus}</dd>
        <dt>NIC industry code</dt>
        <dd>{decoded.industryActivityCode}</dd>
        <dt>State / UT</dt>
        <dd>
          {decoded.stateCode} — {decoded.stateName}
        </dd>
        <dt>Incorporation year</dt>
        <dd>{decoded.incorporationYear}</dd>
        <dt>Company classification</dt>
        <dd>
          {decoded.companyClassificationCode} — {decoded.companyClassificationName}
        </dd>
        <dt>Registration number</dt>
        <dd>{decoded.registrationNumber}</dd>
      </dl>
    )
  }

  return (
    <dl>
      <dt>Entity</dt>
      <dd>{identifier.decodedInformation.entityType}</dd>
      <dt>Listing</dt>
      <dd>{identifier.decodedInformation.listingStatus}</dd>
      <dt>State</dt>
      <dd>{identifier.decodedInformation.state}</dd>
      <dt>Incorporation year</dt>
      <dd>{identifier.decodedInformation.incorporationYear}</dd>
      <dt>Company type</dt>
      <dd>{identifier.decodedInformation.companyType}</dd>
      <dt>Letter series</dt>
      <dd>{identifier.decodedInformation.letterSeries}</dd>
      <dt>Registration number</dt>
      <dd>{identifier.decodedInformation.registrationNumber}</dd>
    </dl>
  )
}

import type { IdentifierAnalysisResult } from '../domain/types'

interface BatchSummaryProps {
  analysis: readonly IdentifierAnalysisResult[]
}

export function BatchSummary({ analysis }: BatchSummaryProps) {
  const valid = analysis.filter(
    ({ validationStatus }) => validationStatus === 'PROVISIONAL_PATTERN_MATCH',
  ).length
  const invalid = analysis.filter(
    ({ validationStatus }) => validationStatus === 'PROVISIONAL_PATTERN_MISMATCH',
  ).length
  const unsupported = analysis.filter(
    ({ validationStatus }) => validationStatus === 'UNSUPPORTED_FORMAT',
  ).length
  const unknown = analysis.filter(
    ({ validationStatus }) => validationStatus === 'UNKNOWN_IDENTIFIER_TYPE',
  ).length
  const validRate = analysis.length === 0 ? 0 : Math.round((valid / analysis.length) * 100)

  return (
    <aside className="summary-card" aria-labelledby="batch-summary-title">
      <div className="summary-card__header">
        <div>
          <p className="section-kicker">Batch Summary</p>
          <h2 id="batch-summary-title">Processing overview</h2>
        </div>
        <span className="summary-card__rate">{validRate}%</span>
      </div>

      <p className="summary-card__description">
        Valid rate: share of processed identifiers that pass configured structural and code-table rules.
      </p>

      <dl className="summary-grid">
        <div className="summary-metric">
          <dt>Total processed</dt>
          <dd>{analysis.length}</dd>
        </div>
        <div className="summary-metric summary-metric--match">
          <dt>Valid</dt>
          <dd>{valid}</dd>
        </div>
        <div className="summary-metric summary-metric--mismatch">
          <dt>Invalid</dt>
          <dd>{invalid}</dd>
        </div>
        <div className="summary-metric summary-metric--other">
          <dt>Unsupported / unknown</dt>
          <dd>{unsupported + unknown}</dd>
        </div>
      </dl>
    </aside>
  )
}

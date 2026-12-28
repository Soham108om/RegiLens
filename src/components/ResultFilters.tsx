export type ResultFilter =
  | 'ALL'
  | 'PROVISIONAL_PATTERN_MATCH'
  | 'PROVISIONAL_PATTERN_MISMATCH'
  | 'UNSUPPORTED_FORMAT'
  | 'UNKNOWN_IDENTIFIER_TYPE'

interface ResultFiltersProps {
  activeFilter: ResultFilter
  counts: Record<ResultFilter, number>
  onChange: (filter: ResultFilter) => void
}

const filters: readonly { value: ResultFilter; label: string }[] = [
  { value: 'ALL', label: 'All' },
  { value: 'PROVISIONAL_PATTERN_MATCH', label: 'Valid' },
  { value: 'PROVISIONAL_PATTERN_MISMATCH', label: 'Invalid' },
  { value: 'UNSUPPORTED_FORMAT', label: 'Unsupported' },
  { value: 'UNKNOWN_IDENTIFIER_TYPE', label: 'Unknown' },
]

export function ResultFilters({ activeFilter, counts, onChange }: ResultFiltersProps) {
  return (
    <div className="result-filters" aria-label="Filter validation results">
      {filters.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          className="filter-button"
          aria-pressed={activeFilter === value}
          onClick={() => onChange(value)}
        >
          {label}
          <span aria-hidden="true">{counts[value]}</span>
        </button>
      ))}
    </div>
  )
}

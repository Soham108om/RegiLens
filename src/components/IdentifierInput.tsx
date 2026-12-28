interface IdentifierInputProps {
  value: string
  identifierCount: number
  onChange: (value: string) => void
  onValidate: () => void
}

export function IdentifierInput({
  value,
  identifierCount,
  onChange,
  onValidate,
}: IdentifierInputProps) {
  return (
    <section className="input-card" aria-labelledby="bulk-input-title">
      <div className="card-heading">
        <p className="section-kicker">Workspace</p>
        <h2 id="bulk-input-title">Bulk Identifier Input</h2>
        <p>
          Enter one CIN or LLPIN per line. Identifiers are validated against the configured
          structural and code-table rules.
        </p>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault()
          onValidate()
        }}
      >
        <label htmlFor="identifier-input">Identifiers, one per line</label>
        <textarea
          id="identifier-input"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          rows={11}
          spellCheck={false}
          aria-describedby="identifier-input-help"
        />
        <small id="identifier-input-help">
          Blank lines are ignored. Whitespace is trimmed and letters are normalized to uppercase.
          LLPIN format: 3 uppercase letters + hyphen + 4 digits.
        </small>

        <div className="input-card__actions">
          <span role="status" aria-live="polite">
            {identifierCount} identifier{identifierCount === 1 ? '' : 's'}
          </span>
          <button type="submit" disabled={identifierCount === 0}>
            Validate
          </button>
        </div>
      </form>
    </section>
  )
}

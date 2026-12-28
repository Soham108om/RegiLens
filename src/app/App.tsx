import { useMemo, useState } from 'react'
import { BatchSummary } from '../components/BatchSummary'
import { validateCin } from '../cin/validate-cin'
import { IdentifierInput } from '../components/IdentifierInput'
import { ParsedIdentifiersPanel } from '../components/ParsedIdentifiersPanel'
import { classifyIdentifierType } from '../input/classify-identifier-type'
import { parseIdentifiers } from '../input/parse-identifiers'
import { validateLlpin } from '../llpin/validate-llpin'
import { orchestrateIdentifiers } from '../results/orchestrate-identifiers'
import './App.css'

const validationDependencies = {
  classifyIdentifier: classifyIdentifierType,
  cinValidator: ({ normalizedInput }: { normalizedInput: string }) => validateCin(normalizedInput),
  llpinValidator: ({ normalizedInput }: { normalizedInput: string }) =>
    validateLlpin(normalizedInput),
}

export default function App() {
  const [input, setInput] = useState('')
  const [validationRun, setValidationRun] = useState(0)
  const parsedInput = useMemo(() => parseIdentifiers(input), [input])
  const analysis = useMemo(
    () => orchestrateIdentifiers(parsedInput.identifiers, validationDependencies),
    [parsedInput.identifiers, validationRun],
  )

  return (
    <main>
      <header className="app-header">
        <div>
          <p className="eyebrow">Product identity</p>
          <h1>RegiLens</h1>
          <p className="app-header__subtitle">CIN & LLPIN Intelligence Checker</p>
        </div>
        <p className="app-header__context">Institutional validation workspace</p>
      </header>

      <div className="workspace-grid">
        <IdentifierInput
          value={input}
          identifierCount={parsedInput.identifiers.length}
          onChange={setInput}
          onValidate={() => setValidationRun((run) => run + 1)}
        />
        <BatchSummary analysis={analysis} />
      </div>

      <ParsedIdentifiersPanel parsedInput={parsedInput} analysis={analysis} />
      <footer>
        Validates official MCA structural and code-table rules. Does not query live MCA Master Data
        for active/struck-off status.
      </footer>
    </main>
  )
}

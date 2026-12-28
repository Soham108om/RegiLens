import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { validateCin } from '../../src/cin/validate-cin'
import { ParsedIdentifiersPanel } from '../../src/components/ParsedIdentifiersPanel'
import { classifyIdentifierType } from '../../src/input/classify-identifier-type'
import { parseIdentifiers } from '../../src/input/parse-identifiers'
import { validateLlpin } from '../../src/llpin/validate-llpin'
import { orchestrateIdentifiers } from '../../src/results/orchestrate-identifiers'

const dependencies = {
  classifyIdentifier: classifyIdentifierType,
  cinValidator: ({ normalizedInput }: { normalizedInput: string }) => validateCin(normalizedInput),
  llpinValidator: ({ normalizedInput }: { normalizedInput: string }) =>
    validateLlpin(normalizedInput),
}

describe('ParsedIdentifiersPanel', () => {
  it('renders mixed validation results, decoded fields, errors, and duplicate traceability', () => {
    const parsedInput = parseIdentifiers(
      '  u51101dl2007ptc157336  \nAAA-3273\nAAA3273\nbad\nAAA-3273\nU51101DL2007PTC15733',
    )
    const analysis = orchestrateIdentifiers(parsedInput.identifiers, dependencies)
    const markup = renderToStaticMarkup(
      createElement(ParsedIdentifiersPanel, {
        parsedInput,
        analysis,
      }),
    )

    expect(markup).toContain('Line')
    expect(markup).toContain('Pattern Match')
    expect(markup).toContain('Pattern Mismatch')
    expect(markup).toContain('Unsupported format')
    expect(markup).toContain('Unknown identifier type')
    expect(markup).toContain('Listing status')
    expect(markup).toContain('NIC industry code')
    expect(markup).toContain('State / UT')
    expect(markup).toContain('Incorporation year')
    expect(markup).toContain('Company classification')
    expect(markup).toContain('Registration number')
    expect(markup).toContain('Decoded fields')
    expect(markup).toContain('First seen on line 2')
    expect(markup).toContain('Hyphenless LLPIN candidate is unsupported')
    expect(markup).toContain('CIN must contain exactly 21 characters')
  })

  it('renders the MCA verification caveat', async () => {
    const { default: App } = await import('../../src/app/App')
    const markup = renderToStaticMarkup(createElement(App))

    expect(markup).toContain(
      'Validates official MCA structural and code-table rules. Does not query live MCA Master Data for active/struck-off status.',
    )
  })
})

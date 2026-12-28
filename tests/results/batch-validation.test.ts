import { describe, expect, it } from 'vitest'
import { validateCin } from '../../src/cin/validate-cin'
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

describe('batch validation', () => {
  it('validates mixed CIN and LLPIN batches', () => {
    const parsed = parseIdentifiers('U51101DL2007PTC157336\nAAA-3273')
    const result = orchestrateIdentifiers(parsed.identifiers, dependencies)

    expect(result.map(({ validationStatus }) => validationStatus)).toEqual([
      'PROVISIONAL_PATTERN_MATCH',
      'PROVISIONAL_PATTERN_MATCH',
    ])
    expect(result.map(({ identifierType }) => identifierType)).toEqual(['CIN', 'LLPIN'])
  })

  it('continues after invalid identifiers', () => {
    const parsed = parseIdentifiers('U51101DL2007PTC157336\nbad\nAAA-3273')
    const result = orchestrateIdentifiers(parsed.identifiers, dependencies)

    expect(result.map(({ validationStatus }) => validationStatus)).toEqual([
      'PROVISIONAL_PATTERN_MATCH',
      'UNKNOWN_IDENTIFIER_TYPE',
      'PROVISIONAL_PATTERN_MATCH',
    ])
  })

  it('keeps FLLPIN-like input unknown when no format is established', () => {
    const parsed = parseIdentifiers('FLLPIN')
    const result = orchestrateIdentifiers(parsed.identifiers, dependencies)

    expect(result[0]?.identifierType).toBe('UNKNOWN')
    expect(result[0]?.validationStatus).toBe('UNKNOWN_IDENTIFIER_TYPE')
  })

  it('returns valid, invalid, unsupported, and unknown results in one batch', () => {
    const parsed = parseIdentifiers(
      'U51101DL2007PTC157336\nAAA-3273\nU51101DL2007PTC15733\nAAA3273\nbad',
    )
    const result = orchestrateIdentifiers(parsed.identifiers, dependencies)

    expect(result.map(({ validationStatus }) => validationStatus)).toEqual([
      'PROVISIONAL_PATTERN_MATCH',
      'PROVISIONAL_PATTERN_MATCH',
      'PROVISIONAL_PATTERN_MISMATCH',
      'UNSUPPORTED_FORMAT',
      'UNKNOWN_IDENTIFIER_TYPE',
    ])
  })

  it('preserves traceability across a mixed batch with blank lines and duplicates', () => {
    const parsed = parseIdentifiers(
      'U51101DL2007PTC157336\nU51101DL2007PTC15733\nAAA-3273\nAAA-12A3\nAAA3273\nbad\n\n  AAA-3273  ',
    )
    const result = orchestrateIdentifiers(parsed.identifiers, dependencies)

    expect(result.map(({ validationStatus }) => validationStatus)).toEqual([
      'PROVISIONAL_PATTERN_MATCH',
      'PROVISIONAL_PATTERN_MISMATCH',
      'PROVISIONAL_PATTERN_MATCH',
      'PROVISIONAL_PATTERN_MISMATCH',
      'UNSUPPORTED_FORMAT',
      'UNKNOWN_IDENTIFIER_TYPE',
      'PROVISIONAL_PATTERN_MATCH',
    ])
    expect(result.map(({ lineNumber }) => lineNumber)).toEqual([1, 2, 3, 4, 5, 6, 8])
    expect(result.map(({ originalValue }) => originalValue)).toEqual([
      'U51101DL2007PTC157336',
      'U51101DL2007PTC15733',
      'AAA-3273',
      'AAA-12A3',
      'AAA3273',
      'bad',
      '  AAA-3273  ',
    ])
    expect(result.map(({ normalizedValue }) => normalizedValue)).toEqual([
      'U51101DL2007PTC157336',
      'U51101DL2007PTC15733',
      'AAA-3273',
      'AAA-12A3',
      'AAA3273',
      'BAD',
      'AAA-3273',
    ])
    expect(result[6]?.duplicate).toEqual({
      isDuplicate: true,
      firstOccurrenceLineNumber: 3,
    })
    expect(parsed.ignoredBlankLines).toEqual([7])
  })

  it('preserves duplicate traceability and original line numbers', () => {
    const parsed = parseIdentifiers('aaa-3273\n  AAA-3273  ')
    const result = orchestrateIdentifiers(parsed.identifiers, dependencies)

    expect(result[0]?.lineNumber).toBe(1)
    expect(result[1]?.lineNumber).toBe(2)
    expect(result[1]?.duplicate).toEqual({
      isDuplicate: true,
      firstOccurrenceLineNumber: 1,
    })
    expect(result.map(({ validationStatus }) => validationStatus)).toEqual([
      'PROVISIONAL_PATTERN_MATCH',
      'PROVISIONAL_PATTERN_MATCH',
    ])
  })

  it('returns no results for empty input', () => {
    const parsed = parseIdentifiers('')

    expect(orchestrateIdentifiers(parsed.identifiers, dependencies)).toEqual([])
  })

  it('validates a large batch without losing entries', () => {
    const input = Array.from({ length: 10_000 }, () => 'AAA-3273').join('\n')
    const parsed = parseIdentifiers(input)
    const result = orchestrateIdentifiers(parsed.identifiers, dependencies)

    expect(result).toHaveLength(10_000)
    expect(
      result.every(
        ({ validationStatus }) => validationStatus === 'PROVISIONAL_PATTERN_MATCH',
      ),
    ).toBe(true)
  })

  it('preserves original line numbers in mixed input', () => {
    const parsed = parseIdentifiers('AAA-3273\n\nbad\nU51101DL2007PTC157336')
    const result = orchestrateIdentifiers(parsed.identifiers, dependencies)

    expect(result.map(({ lineNumber }) => lineNumber)).toEqual([1, 3, 4])
    expect(result.map(({ originalValue }) => originalValue)).toEqual([
      'AAA-3273',
      'bad',
      'U51101DL2007PTC157336',
    ])
  })
})

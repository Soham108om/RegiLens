import { describe, expect, it } from 'vitest'
import { parseIdentifiers } from '../../src/input/parse-identifiers'

describe('parseIdentifiers', () => {
  it('returns an empty result for empty input', () => {
    expect(parseIdentifiers('')).toEqual({
      identifiers: [],
      ignoredBlankLines: [1],
    })
  })

  it('returns an empty result for whitespace-only input', () => {
    expect(parseIdentifiers('   \t')).toEqual({
      identifiers: [],
      ignoredBlankLines: [1],
    })
  })

  it('preserves a single original value and line number', () => {
    expect(parseIdentifiers('abc-1234')).toEqual({
      identifiers: [
        {
          originalValue: 'abc-1234',
          normalizedValue: 'ABC-1234',
          lineNumber: 1,
          duplicate: {
            isDuplicate: false,
          },
        },
      ],
      ignoredBlankLines: [],
    })
  })

  it('parses multiple identifiers', () => {
    const result = parseIdentifiers('first\nsecond')

    expect(result.identifiers).toHaveLength(2)
    expect(result.identifiers[0]?.normalizedValue).toBe('FIRST')
    expect(result.identifiers[1]?.normalizedValue).toBe('SECOND')
  })

  it('ignores blank lines without renumbering later entries', () => {
    const result = parseIdentifiers('first\n\nthird')

    expect(result.ignoredBlankLines).toEqual([2])
    expect(result.identifiers.map(({ lineNumber }) => lineNumber)).toEqual([1, 3])
  })

  it('trims surrounding whitespace and normalizes letters to uppercase', () => {
    expect(parseIdentifiers('  abc-1234  ')).toEqual({
      identifiers: [
        {
          originalValue: '  abc-1234  ',
          normalizedValue: 'ABC-1234',
          lineNumber: 1,
          duplicate: {
            isDuplicate: false,
          },
        },
      ],
      ignoredBlankLines: [],
    })
  })

  it('marks normalized duplicates and retains their source lines', () => {
    const result = parseIdentifiers('aaa-1234\n  AAA-1234  ')

    expect(result.identifiers).toHaveLength(2)
    expect(result.identifiers[1]).toEqual({
      originalValue: '  AAA-1234  ',
      normalizedValue: 'AAA-1234',
      lineNumber: 2,
      duplicate: {
        isDuplicate: true,
        firstOccurrenceLineNumber: 1,
      },
    })
  })

  it('preserves original line numbers for mixed input', () => {
    const result = parseIdentifiers('first\n\nsecond\ninvalid!')

    expect(result.identifiers.map(({ lineNumber }) => lineNumber)).toEqual([1, 3, 4])
    expect(result.ignoredBlankLines).toEqual([2])
    expect(result.identifiers.map(({ originalValue }) => originalValue)).toEqual([
      'first',
      'second',
      'invalid!',
    ])
  })

  it('handles CRLF input and preserves physical line numbers', () => {
    const result = parseIdentifiers('first\r\n\r\nsecond')

    expect(result.identifiers.map(({ lineNumber }) => lineNumber)).toEqual([1, 3])
    expect(result.ignoredBlankLines).toEqual([2])
  })

  it('preserves special characters and unexpected whitespace', () => {
    const result = parseIdentifiers('\u00a0@@@\u00a0\n\u00a0é\u00a0')

    expect(result.identifiers.map(({ normalizedValue }) => normalizedValue)).toEqual(['@@@', 'É'])
  })

  it('preserves very long identifiers without truncation', () => {
    const longIdentifier = 'X'.repeat(10_000)
    const result = parseIdentifiers(longIdentifier)

    expect(result.identifiers[0]?.normalizedValue).toBe(longIdentifier)
  })
})

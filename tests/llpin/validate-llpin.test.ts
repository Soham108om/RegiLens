import { describe, expect, it } from 'vitest'
import { parseIdentifiers } from '../../src/input/parse-identifiers'
import { validateLlpin } from '../../src/llpin/validate-llpin'

const llpinCases = [
  { position: 1, field: 'letterSeries', invalidCharacter: '1' },
  { position: 2, field: 'letterSeries', invalidCharacter: '1' },
  { position: 3, field: 'letterSeries', invalidCharacter: '1' },
  { position: 5, field: 'registrationNumber', invalidCharacter: 'A' },
  { position: 6, field: 'registrationNumber', invalidCharacter: 'A' },
  { position: 7, field: 'registrationNumber', invalidCharacter: 'A' },
  { position: 8, field: 'registrationNumber', invalidCharacter: 'A' },
] as const

describe('validateLlpin', () => {
  it.each(['AAA-3273', 'AAA-7599', 'AAB-9711', 'AAA-0025', 'AAM-3674'])(
    'returns valid for observed LLPIN example %s',
    (input) => {
      const result = validateLlpin(input)

      expect(result.status).toBe('PROVISIONAL_PATTERN_MATCH')
      if (result.status === 'PROVISIONAL_PATTERN_MATCH') {
        expect(result.decodedInformation).toEqual({
          identifierType: 'LLPIN',
          entityType: 'LLP',
          listingStatus: 'Unlisted',
          state: 'Not encoded in LLPIN',
          incorporationYear: 'Not encoded in LLPIN',
          companyType: 'Limited Liability Partnership',
          letterSeries: input.slice(0, 3),
          registrationNumber: input.slice(4, 8),
        })
      }
    },
  )

  it.each([
    ['empty input', '', 0],
    ['short input', 'AAA-123', 7],
    ['long input', 'AAA-12345', 9],
  ])('returns invalid for %s', (_name, input, actualLength) => {
    const result = validateLlpin(input)

    expect(result.status).toBe('PROVISIONAL_PATTERN_MISMATCH')
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: 'INVALID_LENGTH',
        actualLength,
        expectedLength: 8,
      }),
    )
  })

  it('reports a missing separator for a hyphenless value', () => {
    const result = validateLlpin('AAA3273')

    expect(result.status).toBe('UNSUPPORTED_FORMAT')
    expect(result.errors).toEqual([
      {
        code: 'MISSING_SEPARATOR',
        message:
          'Hyphenless LLPIN candidate is unsupported because separator normalization is not established.',
        position: 4,
      },
    ])
  })

  it('reports a misplaced separator', () => {
    const result = validateLlpin('AAA13273')

    expect(result.status).toBe('PROVISIONAL_PATTERN_MISMATCH')
    expect(result.errors).toContainEqual(
      expect.objectContaining({
        code: 'INVALID_SEPARATOR',
        position: 4,
        offendingCharacter: '1',
      }),
    )
  })

  it.each(llpinCases)(
    'reports an invalid character at position $position',
    ({ position, field, invalidCharacter }) => {
      const input = replaceCharacter('AAA-3273', position, invalidCharacter)
      const result = validateLlpin(input)

      expect(result.status).toBe('PROVISIONAL_PATTERN_MISMATCH')
      expect(result.errors).toEqual([
        {
          code: 'INVALID_CHARACTER',
          message: expect.any(String),
          position,
          offendingCharacter: invalidCharacter,
          field,
        },
      ])
    },
  )

  it('reports multiple separators and invalid numeric characters', () => {
    const result = validateLlpin('AAA--123')

    expect(result.status).toBe('PROVISIONAL_PATTERN_MISMATCH')
    expect(result.errors).toEqual([
      {
        code: 'INVALID_CHARACTER',
        message: expect.any(String),
        position: 5,
        offendingCharacter: '-',
        field: 'registrationNumber',
      },
    ])
  })

  it('reports multiple invalid characters in deterministic position order', () => {
    const result = validateLlpin('A1A-32A3')

    expect(result.status).toBe('PROVISIONAL_PATTERN_MISMATCH')
    expect(
      result.errors.map((error) => (error.code === 'INVALID_CHARACTER' ? error.position : 0)),
    ).toEqual([2, 7])
  })

  it('normalizes lowercase and surrounding whitespace through the parser', () => {
    const parsed = parseIdentifiers('  aaa-3273  ').identifiers[0]

    expect(parsed?.normalizedValue).toBe('AAA-3273')
    expect(validateLlpin(parsed?.normalizedValue ?? '').status).toBe(
      'PROVISIONAL_PATTERN_MATCH',
    )
  })

  function replaceCharacter(input: string, position: number, character: string): string {
    return `${input.slice(0, position - 1)}${character}${input.slice(position)}`
  }

  it('accepts a leading-zero numeric segment', () => {
    expect(validateLlpin('AAA-0025').status).toBe('PROVISIONAL_PATTERN_MATCH')
  })

  it('does not silently accept hyphenless input', () => {
    expect(validateLlpin('AAA3273').status).toBe('UNSUPPORTED_FORMAT')
  })
})

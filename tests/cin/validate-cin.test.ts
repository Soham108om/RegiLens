import { describe, expect, it } from 'vitest'
import { COMPANY_CLASSIFICATION_NAMES, STATE_CODE_NAMES } from '../../src/cin/cin-mappings'
import { decodeCin } from '../../src/cin/decode-cin'
import { validateCin } from '../../src/cin/validate-cin'
import { parseIdentifiers } from '../../src/input/parse-identifiers'

const EXAMPLE_CIN = 'U51101DL2007PTC157336'

const positionCases = [
  {
    position: 1,
    invalidCharacter: 'X',
    expectedCode: 'INVALID_LISTING_STATUS',
  },
  {
    position: 2,
    invalidCharacter: 'A',
    expectedCode: 'INVALID_CHARACTER',
  },
  {
    position: 3,
    invalidCharacter: 'A',
    expectedCode: 'INVALID_CHARACTER',
  },
  {
    position: 4,
    invalidCharacter: 'A',
    expectedCode: 'INVALID_CHARACTER',
  },
  {
    position: 5,
    invalidCharacter: 'A',
    expectedCode: 'INVALID_CHARACTER',
  },
  {
    position: 6,
    invalidCharacter: 'A',
    expectedCode: 'INVALID_CHARACTER',
  },
  {
    position: 7,
    invalidCharacter: '1',
    expectedCode: 'INVALID_STATE_CODE',
  },
  {
    position: 8,
    invalidCharacter: '1',
    expectedCode: 'INVALID_STATE_CODE',
  },
  {
    position: 9,
    invalidCharacter: 'A',
    expectedCode: 'INVALID_CHARACTER',
  },
  {
    position: 10,
    invalidCharacter: 'A',
    expectedCode: 'INVALID_CHARACTER',
  },
  {
    position: 11,
    invalidCharacter: 'A',
    expectedCode: 'INVALID_CHARACTER',
  },
  {
    position: 12,
    invalidCharacter: 'A',
    expectedCode: 'INVALID_CHARACTER',
  },
  {
    position: 13,
    invalidCharacter: '1',
    expectedCode: 'INVALID_COMPANY_CLASSIFICATION',
  },
  {
    position: 14,
    invalidCharacter: '1',
    expectedCode: 'INVALID_COMPANY_CLASSIFICATION',
  },
  {
    position: 15,
    invalidCharacter: '1',
    expectedCode: 'INVALID_COMPANY_CLASSIFICATION',
  },
  {
    position: 16,
    invalidCharacter: 'A',
    expectedCode: 'INVALID_CHARACTER',
  },
  {
    position: 17,
    invalidCharacter: 'A',
    expectedCode: 'INVALID_CHARACTER',
  },
  {
    position: 18,
    invalidCharacter: 'A',
    expectedCode: 'INVALID_CHARACTER',
  },
  {
    position: 19,
    invalidCharacter: 'A',
    expectedCode: 'INVALID_CHARACTER',
  },
  {
    position: 20,
    invalidCharacter: 'A',
    expectedCode: 'INVALID_CHARACTER',
  },
  {
    position: 21,
    invalidCharacter: 'A',
    expectedCode: 'INVALID_CHARACTER',
  },
] as const

describe('validateCin', () => {
  it('returns valid with decoded lookup values for a supported CIN', () => {
    expect(validateCin(EXAMPLE_CIN)).toEqual({
      status: 'PROVISIONAL_PATTERN_MATCH',
      identifierType: 'CIN',
      decodedInformation: {
        identifierType: 'CIN',
        listingStatus: 'Unlisted',
        industryActivityCode: '51101',
        stateCode: 'DL',
        stateName: 'Delhi',
        incorporationYear: '2007',
        companyClassificationCode: 'PTC',
        companyClassificationName: 'Private Limited Company',
        registrationNumber: '157336',
      },
      errors: [],
    })
  })

  it.each([
    ['empty input', '', 0],
    ['20-character input', EXAMPLE_CIN.slice(0, -1), 20],
    ['22-character input', `${EXAMPLE_CIN}0`, 22],
  ])('returns INVALID for %s', (_name, input, actualLength) => {
    const result = validateCin(input)

    expect(result.status).toBe('PROVISIONAL_PATTERN_MISMATCH')
    expect(result.errors).toEqual([
      {
        code: 'INVALID_LENGTH',
        message: 'CIN must contain exactly 21 characters.',
        actualLength,
        expectedLength: 21,
      },
    ])
  })

  it.each(positionCases)(
    'reports the correct error at position $position',
    ({ position, invalidCharacter, expectedCode }) => {
      const input = replaceCharacter(EXAMPLE_CIN, position, invalidCharacter)
      const result = validateCin(input)

      expect(result.status).toBe('PROVISIONAL_PATTERN_MISMATCH')
      expect(result.errors.map(({ code }) => code)).toContain(expectedCode)
    },
  )

  it('reports listing status, state, year, and classification errors in deterministic order', () => {
    let input = EXAMPLE_CIN
    input = replaceCharacter(input, 1, 'X')
    input = replaceCharacter(input, 7, '1')
    input = replaceCharacter(input, 9, 'A')
    input = replaceCharacter(input, 13, '1')
    const result = validateCin(input)

    expect(result.status).toBe('PROVISIONAL_PATTERN_MISMATCH')
    expect(result.errors.map(({ code }) => code)).toEqual([
      'INVALID_LISTING_STATUS',
      'INVALID_STATE_CODE',
      'INVALID_CHARACTER',
      'INVALID_COMPANY_CLASSIFICATION',
    ])
  })

  it('returns exact human-readable lookup errors', () => {
    expect(validateCin('X51101DL2026PTC157336').errors).toEqual([
      {
        code: 'INVALID_LISTING_STATUS',
        message:
          "Invalid listing status 'X' at position 1. Position 1 must be 'L' (Listed) or 'U' (Unlisted).",
        position: 1,
        offendingCharacter: 'X',
      },
    ])

    expect(validateCin('U51101XX2026PTC157336').errors).toEqual([
      {
        code: 'INVALID_STATE_CODE',
        message: "Invalid state code 'XX' at positions 7–8.",
        positionStart: 7,
        positionEnd: 8,
        stateCode: 'XX',
      },
    ])

    expect(validateCin('U51101DL2027PTC157336').errors).toEqual([
      {
        code: 'INVALID_INCORPORATION_YEAR',
        message:
          "Invalid incorporation year '2027'. Year must be a 4-digit number between 1850 and 2026.",
        positionStart: 9,
        positionEnd: 12,
        year: '2027',
      },
    ])

    expect(validateCin('U51101DL2026XYZ157336').errors).toEqual([
      {
        code: 'INVALID_COMPANY_CLASSIFICATION',
        message: "Unknown company classification 'XYZ' at positions 13–15.",
        positionStart: 13,
        positionEnd: 15,
        classificationCode: 'XYZ',
      },
    ])
  })

  it('maps L and U listing statuses', () => {
    expect(decodeCin('L51101DL2026PTC157336').listingStatus).toBe('Listed')
    expect(decodeCin('U51101DL2026PTC157336').listingStatus).toBe('Unlisted')
  })

  it.each(Object.entries(STATE_CODE_NAMES))('maps state code %s to %s', (stateCode, stateName) => {
    const decoded = decodeCin(`U51101${stateCode}2026PTC157336`)

    expect(decoded.stateCode).toBe(stateCode)
    expect(decoded.stateName).toBe(stateName)
  })

  it.each(Object.entries(COMPANY_CLASSIFICATION_NAMES))(
    'maps classification %s to %s',
    (classificationCode, classificationName) => {
      const decoded = decodeCin(`U51101DL2026${classificationCode}157336`)

      expect(decoded.companyClassificationCode).toBe(classificationCode)
      expect(decoded.companyClassificationName).toBe(classificationName)
    },
  )

  it.each([
    ['1850', true],
    ['2026', true],
    ['1849', false],
    ['2027', false],
  ])('handles incorporation year %s', (year, isValid) => {
    const result = validateCin(`U51101DL${year}PTC157336`)

    expect(result.status).toBe(
      isValid ? 'PROVISIONAL_PATTERN_MATCH' : 'PROVISIONAL_PATTERN_MISMATCH',
    )
  })

  it('normalizes lowercase and surrounding whitespace through the parser', () => {
    const parsed = parseIdentifiers('  u51101dl2007ptc157336  ').identifiers[0]

    expect(parsed?.normalizedValue).toBe(EXAMPLE_CIN)
    expect(validateCin(parsed?.normalizedValue ?? '').status).toBe(
      'PROVISIONAL_PATTERN_MATCH',
    )
  })

  it('supports the full numeric NIC range and registration-number range', () => {
    expect(validateCin('U00000DL2026PTC000000').status).toBe(
      'PROVISIONAL_PATTERN_MATCH',
    )
    expect(validateCin('U99999DL2026PTC999999').status).toBe(
      'PROVISIONAL_PATTERN_MATCH',
    )
  })

  it('does not assume a checksum', () => {
    expect(validateCin('U51101DL2007PTC157337').status).toBe(
      'PROVISIONAL_PATTERN_MATCH',
    )
  })

  describe('decodeCin', () => {
    it('decodes supported lookup values', () => {
      expect(decodeCin(EXAMPLE_CIN)).toEqual({
        identifierType: 'CIN',
        listingStatus: 'Unlisted',
        industryActivityCode: '51101',
        stateCode: 'DL',
        stateName: 'Delhi',
        incorporationYear: '2007',
        companyClassificationCode: 'PTC',
        companyClassificationName: 'Private Limited Company',
        registrationNumber: '157336',
      })
    })

    it.each([
      '',
      EXAMPLE_CIN.slice(0, -1),
      'X51101DL2007PTC157336',
      'U51101XX2007PTC157336',
      'U51101DL1849PTC157336',
      'U51101DL2007XYZ157336',
      'U51101DL2007PTC15733A',
    ])('rejects malformed direct decoder input %s', (input) => {
      expect(() => decodeCin(input)).toThrow(TypeError)
    })
  })
})

function replaceCharacter(input: string, position: number, character: string): string {
  return `${input.slice(0, position - 1)}${character}${input.slice(position)}`
}

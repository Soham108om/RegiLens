import { describe, expect, it, vi } from 'vitest'
import type { CinValidator } from '../../src/cin/cin-types'
import type { LlpinValidator } from '../../src/llpin/llpin-types'
import { orchestrateIdentifiers } from '../../src/results/orchestrate-identifiers'

describe('orchestrateIdentifiers', () => {
  it('uses the selected validator contract without implementing format rules', () => {
    const cinValidator = vi.fn<CinValidator>(() => ({
      status: 'PROVISIONAL_PATTERN_MISMATCH',
      identifierType: 'CIN',
      decodedInformation: null,
      errors: [
        {
          code: 'UNKNOWN_IDENTIFIER_TYPE',
          message: 'Test validation error',
        },
      ],
    }))
    const llpinValidator = vi.fn<LlpinValidator>(() => ({
      status: 'PROVISIONAL_PATTERN_MISMATCH',
      identifierType: 'LLPIN',
      decodedInformation: null,
      errors: [
        {
          code: 'UNKNOWN_IDENTIFIER_TYPE',
          message: 'Test validation error',
        },
      ],
    }))

    const result = orchestrateIdentifiers(
      [
        {
          originalValue: 'test-cin',
          normalizedValue: 'TEST-CIN',
          lineNumber: 1,
          duplicate: {
            isDuplicate: false,
          },
        },
      ],
      {
        classifyIdentifier: () => 'CIN',
        cinValidator,
        llpinValidator,
      },
    )

    expect(cinValidator).toHaveBeenCalledWith({ normalizedInput: 'TEST-CIN' })
    expect(llpinValidator).not.toHaveBeenCalled()
    expect(result[0]?.validationStatus).toBe('PROVISIONAL_PATTERN_MISMATCH')
  })

  it('returns an unsupported format result for FLLPIN', () => {
    const result = orchestrateIdentifiers(
      [
        {
          originalValue: 'unsupported',
          normalizedValue: 'UNSUPPORTED',
          lineNumber: 4,
          duplicate: {
            isDuplicate: false,
          },
        },
      ],
      {
        classifyIdentifier: () => 'FLLPIN',
        cinValidator: () => ({
          status: 'PROVISIONAL_PATTERN_MISMATCH',
          identifierType: 'CIN',
          decodedInformation: null,
          errors: [],
        }),
        llpinValidator: () => ({
          status: 'PROVISIONAL_PATTERN_MISMATCH',
          identifierType: 'LLPIN',
          decodedInformation: null,
          errors: [],
        }),
      },
    )

    expect(result[0]?.validationStatus).toBe('UNSUPPORTED_FORMAT')
    expect(result[0]?.identifierType).toBe('FLLPIN')
    expect(result[0]?.lineNumber).toBe(4)
  })
})

import type { ValidationError } from '../domain/types'
import type { LlpinValidationResult } from './llpin-types'

const LLPIN_LENGTH = 8

export function validateLlpin(normalizedInput: string): LlpinValidationResult {
  if (normalizedInput.length === 7 && /^[A-Z]{3}[0-9]{4}$/.test(normalizedInput)) {
    return {
      status: 'UNSUPPORTED_FORMAT',
      identifierType: 'LLPIN',
      decodedInformation: null,
      errors: [
        {
          code: 'MISSING_SEPARATOR',
          message:
            'Hyphenless LLPIN candidate is unsupported because separator normalization is not established.',
          position: 4,
        },
      ],
    }
  }

  if (normalizedInput.length !== LLPIN_LENGTH) {
    return {
      status: 'PROVISIONAL_PATTERN_MISMATCH',
      identifierType: 'LLPIN',
      decodedInformation: null,
      errors: [
        {
          code: 'INVALID_LENGTH',
          message: `LLPIN must contain exactly ${LLPIN_LENGTH} characters including the separator.`,
          actualLength: normalizedInput.length,
          expectedLength: LLPIN_LENGTH,
        },
      ],
    }
  }

  const errors = collectLlpinErrors(normalizedInput)

  if (errors.length > 0) {
    return {
      status: 'PROVISIONAL_PATTERN_MISMATCH',
      identifierType: 'LLPIN',
      decodedInformation: null,
      errors,
    }
  }

  return {
    status: 'PROVISIONAL_PATTERN_MATCH',
    identifierType: 'LLPIN',
    decodedInformation: {
      identifierType: 'LLPIN',
      entityType: 'LLP',
      listingStatus: 'Unlisted',
      state: 'Not encoded in LLPIN',
      incorporationYear: 'Not encoded in LLPIN',
      companyType: 'Limited Liability Partnership',
      letterSeries: normalizedInput.slice(0, 3),
      registrationNumber: normalizedInput.slice(4, 8),
    },
    errors: [],
  }
}

function collectLlpinErrors(normalizedInput: string): ValidationError[] {
  const errors: ValidationError[] = []

  checkRange(normalizedInput, 0, 3, /^[A-Z]$/, 'letterSeries', 'Letter series', errors)

  const separator = normalizedInput[3]
  if (separator !== '-') {
    errors.push({
      code: 'INVALID_SEPARATOR',
      message: "LLPIN separator must be '-' at position 4.",
      position: 4,
      offendingCharacter: separator ?? '',
    })
  }

  checkRange(normalizedInput, 4, 8, /^\d$/, 'registrationNumber', 'Registration number', errors)

  return errors
}

function checkRange(
  input: string,
  startIndex: number,
  endIndex: number,
  pattern: RegExp,
  field: string,
  fieldLabel: string,
  errors: ValidationError[],
): void {
  for (let index = startIndex; index < endIndex; index += 1) {
    const character = input[index]

    if (character === undefined || pattern.test(character)) {
      continue
    }

    errors.push({
      code: 'INVALID_CHARACTER',
      message: `${fieldLabel} contains an invalid character at position ${index + 1}.`,
      position: index + 1,
      offendingCharacter: character,
      field,
    })
  }
}

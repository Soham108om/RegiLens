import type { ValidationError } from '../domain/types'
import { getCompanyClassificationName, getStateName } from './cin-mappings'
import { CIN_LENGTH, decodeCin } from './decode-cin'
import type { CinValidationResult } from './cin-types'

export function validateCin(normalizedInput: string): CinValidationResult {
  if (normalizedInput.length !== CIN_LENGTH) {
    return {
      status: 'PROVISIONAL_PATTERN_MISMATCH',
      identifierType: 'CIN',
      decodedInformation: null,
      errors: [
        {
          code: 'INVALID_LENGTH',
          message: `CIN must contain exactly ${CIN_LENGTH} characters.`,
          actualLength: normalizedInput.length,
          expectedLength: CIN_LENGTH,
        },
      ],
    }
  }

  const errors = collectCinErrors(normalizedInput)

  if (errors.length > 0) {
    return {
      status: 'PROVISIONAL_PATTERN_MISMATCH',
      identifierType: 'CIN',
      decodedInformation: null,
      errors,
    }
  }

  return {
    status: 'PROVISIONAL_PATTERN_MATCH',
    identifierType: 'CIN',
    decodedInformation: decodeCin(normalizedInput),
    errors: [],
  }
}

function collectCinErrors(normalizedInput: string): ValidationError[] {
  const errors: ValidationError[] = []

  const listingCharacter = normalizedInput[0]
  if (listingCharacter !== 'L' && listingCharacter !== 'U') {
    errors.push({
      code: 'INVALID_LISTING_STATUS',
      message: `Invalid listing status '${listingCharacter ?? ''}' at position 1. Position 1 must be 'L' (Listed) or 'U' (Unlisted).`,
      position: 1,
      offendingCharacter: listingCharacter ?? '',
    })
  }

  checkRange(normalizedInput, 1, 6, /^\d$/, 'industryActivityCode', 'NIC industry code', errors)

  const stateCode = normalizedInput.slice(6, 8)
  if (getStateName(stateCode) === undefined) {
    errors.push({
      code: 'INVALID_STATE_CODE',
      message: `Invalid state code '${stateCode}' at positions 7–8.`,
      positionStart: 7,
      positionEnd: 8,
      stateCode,
    })
  }

  const year = normalizedInput.slice(8, 12)
  checkRange(normalizedInput, 8, 12, /^\d$/, 'incorporationYear', 'Incorporation year', errors)
  if (/^\d{4}$/.test(year)) {
    const numericYear = Number(year)
    if (numericYear < 1850 || numericYear > 2026) {
      errors.push({
        code: 'INVALID_INCORPORATION_YEAR',
        message: `Invalid incorporation year '${year}'. Year must be a 4-digit number between 1850 and 2026.`,
        positionStart: 9,
        positionEnd: 12,
        year,
      })
    }
  }

  const classificationCode = normalizedInput.slice(12, 15)
  if (getCompanyClassificationName(classificationCode) === undefined) {
    errors.push({
      code: 'INVALID_COMPANY_CLASSIFICATION',
      message: `Unknown company classification '${classificationCode}' at positions 13–15.`,
      positionStart: 13,
      positionEnd: 15,
      classificationCode,
    })
  }

  checkRange(normalizedInput, 15, 21, /^\d$/, 'registrationNumber', 'Registration number', errors)

  return errors
}

function checkCharacter(
  input: string,
  index: number,
  pattern: RegExp,
  field: string,
  fieldLabel: string,
  errors: ValidationError[],
): void {
  const character = input[index]

  if (character === undefined || pattern.test(character)) {
    return
  }

  errors.push({
    code: 'INVALID_CHARACTER',
    message: `${fieldLabel} contains an invalid character at position ${index + 1}.`,
    position: index + 1,
    offendingCharacter: character,
    field,
  })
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
    checkCharacter(input, index, pattern, field, fieldLabel, errors)
  }
}

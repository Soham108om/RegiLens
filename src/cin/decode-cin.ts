import type { CinDecodedInformation } from '../domain/types'
import { getCompanyClassificationName, getStateName } from './cin-mappings'

export const CIN_LENGTH = 21
export const CIN_PATTERN = /^[A-Z][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/

export function decodeCin(normalizedInput: string): CinDecodedInformation {
  if (normalizedInput.length !== CIN_LENGTH || !CIN_PATTERN.test(normalizedInput)) {
    throw new TypeError('decodeCin requires a normalized CIN matching the supported format.')
  }

  const listingCharacter = normalizedInput[0]
  const stateCode = normalizedInput.slice(6, 8)
  const year = normalizedInput.slice(8, 12)
  const classificationCode = normalizedInput.slice(12, 15)
  const stateName = getStateName(stateCode)
  const companyClassificationName = getCompanyClassificationName(classificationCode)
  const numericYear = Number(year)

  if (
    (listingCharacter !== 'L' && listingCharacter !== 'U') ||
    stateName === undefined ||
    companyClassificationName === undefined ||
    numericYear < 1850 ||
    numericYear > 2026
  ) {
    throw new TypeError('decodeCin requires a normalized CIN with supported lookup values.')
  }

  return {
    identifierType: 'CIN',
    listingStatus: listingCharacter === 'L' ? 'Listed' : 'Unlisted',
    industryActivityCode: normalizedInput.slice(1, 6),
    stateCode,
    stateName,
    incorporationYear: year,
    companyClassificationCode: classificationCode,
    companyClassificationName,
    registrationNumber: normalizedInput.slice(15, 21),
  }
}

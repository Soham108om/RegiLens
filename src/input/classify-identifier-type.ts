import type { IdentifierType } from '../domain/types'

export function classifyIdentifierType(normalizedInput: string): IdentifierType {
  if (isCinCandidate(normalizedInput)) {
    return 'CIN'
  }

  if (isLlpinCandidate(normalizedInput)) {
    return 'LLPIN'
  }

  return 'UNKNOWN'
}

function isCinCandidate(normalizedInput: string): boolean {
  if (/^[A-Z][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/.test(normalizedInput)) {
    return true
  }

  if (
    normalizedInput.length >= 20 &&
    normalizedInput.length <= 22 &&
    /^[A-Z][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{5,7}$/.test(normalizedInput)
  ) {
    return true
  }

  if (normalizedInput.length !== 21 || !/^[A-Z]/.test(normalizedInput)) {
    return false
  }

  const hasValidIndustrySegment = /^[A-Z][0-9]{5}/.test(normalizedInput)
  const hasValidYearSegment = /^.{6}[A-Z]{2}[0-9]{4}/.test(normalizedInput)
  const hasValidRegistrationSegment = /^.{15}[0-9]{6}$/.test(normalizedInput)

  // A 21-character value needs at least two expected numeric segments to avoid
  // classifying arbitrary alphabetic text as a malformed CIN.
  return (
    Number(hasValidIndustrySegment) +
      Number(hasValidYearSegment) +
      Number(hasValidRegistrationSegment) >=
    2
  )
}

function isLlpinCandidate(normalizedInput: string): boolean {
  if (/^[A-Z]{3}-[0-9]{4}$/.test(normalizedInput)) {
    return true
  }

  if (/^[A-Z]{3}[0-9]{4}$/.test(normalizedInput)) {
    return true
  }

  if (/^[A-Z]{3}-[0-9]{3,5}$/.test(normalizedInput)) {
    return true
  }

  if (/^[A-Z]{3}[^-][0-9]{4}$/.test(normalizedInput)) {
    return true
  }

  if (/^[A-Z]{3}-[A-Z0-9]{4}$/.test(normalizedInput)) {
    const finalFourCharacters = normalizedInput.slice(4)
    return (finalFourCharacters.match(/[0-9]/g)?.length ?? 0) >= 3
  }

  return false
}

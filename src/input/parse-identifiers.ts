import type { ParseIdentifiersResult, ParsedIdentifier } from '../domain/types'

/**
 * Blank lines are ignored, but their original line numbers are retained in
 * ignoredBlankLines so the input is never silently discarded.
 */
export function parseIdentifiers(input: string): ParseIdentifiersResult {
  const identifiers: ParsedIdentifier[] = []
  const ignoredBlankLines: number[] = []
  const firstOccurrenceByValue = new Map<string, number>()

  for (const [index, originalValue] of input.split(/\r\n|\n|\r/).entries()) {
    const lineNumber = index + 1
    const trimmedValue = originalValue.trim()

    if (trimmedValue.length === 0) {
      ignoredBlankLines.push(lineNumber)
      continue
    }

    const normalizedValue = trimmedValue.toUpperCase()
    const firstOccurrenceLineNumber = firstOccurrenceByValue.get(normalizedValue)

    if (firstOccurrenceLineNumber === undefined) {
      firstOccurrenceByValue.set(normalizedValue, lineNumber)
      identifiers.push({
        originalValue,
        normalizedValue,
        lineNumber,
        duplicate: {
          isDuplicate: false,
        },
      })
      continue
    }

    identifiers.push({
      originalValue,
      normalizedValue,
      lineNumber,
      duplicate: {
        isDuplicate: true,
        firstOccurrenceLineNumber,
      },
    })
  }

  return {
    identifiers,
    ignoredBlankLines,
  }
}

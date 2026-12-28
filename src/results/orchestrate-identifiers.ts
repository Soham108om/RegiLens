import type { CinValidator } from '../cin/cin-types'
import type { IdentifierType, IdentifierAnalysisResult, ParsedIdentifier } from '../domain/types'
import type { LlpinValidator } from '../llpin/llpin-types'

export interface IdentifierOrchestratorDependencies {
  classifyIdentifier: (normalizedInput: string) => IdentifierType
  cinValidator: CinValidator
  llpinValidator: LlpinValidator
}

export function orchestrateIdentifiers(
  parsedIdentifiers: readonly ParsedIdentifier[],
  dependencies: IdentifierOrchestratorDependencies,
): IdentifierAnalysisResult[] {
  return parsedIdentifiers.map((identifier) => {
    const identifierType = dependencies.classifyIdentifier(identifier.normalizedValue)

    if (identifierType === 'FLLPIN') {
      return {
        ...identifier,
        identifierType: 'FLLPIN',
        validationStatus: 'UNSUPPORTED_FORMAT',
        decodedInformation: null,
        errors: [
          {
            code: 'UNSUPPORTED_FORMAT',
            message:
              'FLLPIN format is not verified and is unsupported by the current structural validator.',
            identifierType: 'FLLPIN',
          },
        ],
      }
    }

    if (identifierType === 'CIN') {
      const validation = dependencies.cinValidator({
        normalizedInput: identifier.normalizedValue,
      })

      if (validation.status === 'PROVISIONAL_PATTERN_MATCH') {
        return {
          ...identifier,
          identifierType: 'CIN',
          validationStatus: 'PROVISIONAL_PATTERN_MATCH',
          decodedInformation: validation.decodedInformation,
          errors: [],
        }
      }

      return {
        ...identifier,
        identifierType: 'CIN',
        validationStatus: validation.status,
        decodedInformation: null,
        errors: validation.errors,
      }
    }

    if (identifierType === 'LLPIN') {
      const validation = dependencies.llpinValidator({
        normalizedInput: identifier.normalizedValue,
      })

      if (validation.status === 'PROVISIONAL_PATTERN_MATCH') {
        return {
          ...identifier,
          identifierType: 'LLPIN',
          validationStatus: 'PROVISIONAL_PATTERN_MATCH',
          decodedInformation: validation.decodedInformation,
          errors: [],
        }
      }

      return {
        ...identifier,
        identifierType: 'LLPIN',
        validationStatus: validation.status,
        decodedInformation: null,
        errors: validation.errors,
      }
    }

    return {
      ...identifier,
      identifierType: 'UNKNOWN',
      validationStatus: 'UNKNOWN_IDENTIFIER_TYPE',
      decodedInformation: null,
      errors: [
        {
          code: 'UNKNOWN_IDENTIFIER_TYPE',
          message:
            'Identifier type could not be recognized. It is not classified as a CIN or LLPIN.',
        },
      ],
    }
  })
}

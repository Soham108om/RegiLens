export type IdentifierType = 'CIN' | 'LLPIN' | 'FLLPIN' | 'UNKNOWN'

export type ValidationStatus =
  | 'PROVISIONAL_PATTERN_MATCH'
  | 'PROVISIONAL_PATTERN_MISMATCH'
  | 'UNSUPPORTED_FORMAT'
  | 'UNKNOWN_IDENTIFIER_TYPE'

export type DuplicateInformation =
  | {
      isDuplicate: false
    }
  | {
      isDuplicate: true
      firstOccurrenceLineNumber: number
    }

export type ValidationError =
  | {
      code: 'INVALID_LENGTH'
      message: string
      actualLength: number
      expectedLength: number
    }
  | {
      code: 'INVALID_CHARACTER'
      message: string
      position: number
      offendingCharacter: string
      field: string
    }
  | {
      code: 'INVALID_LISTING_STATUS'
      message: string
      position: number
      offendingCharacter: string
    }
  | {
      code: 'INVALID_STATE_CODE'
      message: string
      positionStart: number
      positionEnd: number
      stateCode: string
    }
  | {
      code: 'INVALID_INCORPORATION_YEAR'
      message: string
      positionStart: number
      positionEnd: number
      year: string
    }
  | {
      code: 'INVALID_COMPANY_CLASSIFICATION'
      message: string
      positionStart: number
      positionEnd: number
      classificationCode: string
    }
  | {
      code: 'INVALID_SEPARATOR'
      message: string
      position: number
      offendingCharacter: string
    }
  | {
      code: 'MISSING_SEPARATOR'
      message: string
      position: number
    }
  | {
      code: 'UNSUPPORTED_FORMAT'
      message: string
      identifierType: 'FLLPIN'
    }
  | {
      code: 'UNKNOWN_IDENTIFIER_TYPE'
      message: string
    }

export interface IdentifierValidatorInput {
  normalizedInput: string
}

export interface CinDecodedInformation {
  identifierType: 'CIN'
  listingStatus: 'Listed' | 'Unlisted'
  industryActivityCode: string
  stateCode: string
  stateName: string
  incorporationYear: string
  companyClassificationCode: string
  companyClassificationName: string
  registrationNumber: string
}

export interface LlpinDecodedInformation {
  identifierType: 'LLPIN'
  entityType: 'LLP'
  listingStatus: 'Unlisted'
  state: 'Not encoded in LLPIN'
  incorporationYear: 'Not encoded in LLPIN'
  companyType: 'Limited Liability Partnership'
  letterSeries: string
  registrationNumber: string
}

export type DecodedInformation = CinDecodedInformation | LlpinDecodedInformation

export type ValidationResult =
  | {
      status: 'PROVISIONAL_PATTERN_MATCH'
      identifierType: 'CIN'
      decodedInformation: CinDecodedInformation
      errors: readonly []
    }
  | {
      status: 'PROVISIONAL_PATTERN_MISMATCH'
      identifierType: 'CIN'
      decodedInformation: null
      errors: readonly ValidationError[]
    }
  | {
      status: 'PROVISIONAL_PATTERN_MATCH'
      identifierType: 'LLPIN'
      decodedInformation: LlpinDecodedInformation
      errors: readonly []
    }
  | {
      status: 'PROVISIONAL_PATTERN_MISMATCH'
      identifierType: 'LLPIN'
      decodedInformation: null
      errors: readonly ValidationError[]
    }
  | {
      status: 'UNSUPPORTED_FORMAT'
      identifierType: 'LLPIN'
      decodedInformation: null
      errors: readonly ValidationError[]
    }
  | {
      status: 'UNSUPPORTED_FORMAT'
      identifierType: 'FLLPIN'
      decodedInformation: null
      errors: readonly ValidationError[]
    }
  | {
      status: 'UNKNOWN_IDENTIFIER_TYPE'
      identifierType: 'UNKNOWN'
      decodedInformation: null
      errors: readonly ValidationError[]
    }

export interface ParsedIdentifier {
  originalValue: string
  normalizedValue: string
  lineNumber: number
  duplicate: DuplicateInformation
}

export interface ParseIdentifiersResult {
  identifiers: ParsedIdentifier[]
  ignoredBlankLines: number[]
}

type CinAnalysisResult = ParsedIdentifier &
  (
    | {
        validationStatus: 'PROVISIONAL_PATTERN_MATCH'
        identifierType: 'CIN'
        decodedInformation: CinDecodedInformation
        errors: readonly []
      }
    | {
        validationStatus: 'PROVISIONAL_PATTERN_MISMATCH'
        identifierType: 'CIN'
        decodedInformation: null
        errors: readonly ValidationError[]
      }
  )

type LlpinAnalysisResult = ParsedIdentifier &
  (
    | {
        validationStatus: 'PROVISIONAL_PATTERN_MATCH'
        identifierType: 'LLPIN'
        decodedInformation: LlpinDecodedInformation
        errors: readonly []
      }
    | {
        validationStatus: 'PROVISIONAL_PATTERN_MISMATCH'
        identifierType: 'LLPIN'
        decodedInformation: null
        errors: readonly ValidationError[]
      }
    | {
        validationStatus: 'UNSUPPORTED_FORMAT'
        identifierType: 'LLPIN'
        decodedInformation: null
        errors: readonly ValidationError[]
      }
  )

type FllpinAnalysisResult = ParsedIdentifier & {
  validationStatus: 'UNSUPPORTED_FORMAT'
  identifierType: 'FLLPIN'
  decodedInformation: null
  errors: readonly ValidationError[]
}

type UnknownAnalysisResult = ParsedIdentifier & {
  validationStatus: 'UNKNOWN_IDENTIFIER_TYPE'
  identifierType: 'UNKNOWN'
  decodedInformation: null
  errors: readonly ValidationError[]
}

export type IdentifierAnalysisResult =
  CinAnalysisResult | LlpinAnalysisResult | FllpinAnalysisResult | UnknownAnalysisResult

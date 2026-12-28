import type {
  IdentifierValidatorInput,
  ValidationError,
  LlpinDecodedInformation,
} from '../domain/types'

export type LlpinValidatorInput = IdentifierValidatorInput

export type LlpinValidationResult =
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

export type LlpinValidator = (input: LlpinValidatorInput) => LlpinValidationResult

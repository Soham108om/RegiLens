import type {
  IdentifierValidatorInput,
  ValidationError,
  CinDecodedInformation,
} from '../domain/types'

export type CinValidatorInput = IdentifierValidatorInput

export type CinValidationResult =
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

export type CinValidator = (input: CinValidatorInput) => CinValidationResult

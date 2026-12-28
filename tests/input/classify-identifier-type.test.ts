import { describe, expect, it } from 'vitest'
import { classifyIdentifierType } from '../../src/input/classify-identifier-type'

describe('classifyIdentifierType', () => {
  it('classifies a 21-character CIN candidate', () => {
    expect(classifyIdentifierType('U51101DL2007PTC157336')).toBe('CIN')
  })

  it('classifies an incorrect-length CIN candidate', () => {
    expect(classifyIdentifierType('U51101DL2007PTC15733')).toBe('CIN')
  })

  it('classifies a 21-character CIN candidate with an invalid field character', () => {
    expect(classifyIdentifierType('U51101DL20A7PTC157336')).toBe('CIN')
  })

  it('does not classify arbitrary uppercase text as CIN', () => {
    expect(classifyIdentifierType('ABCDEFGHIJKLMNOPQRST')).toBe('UNKNOWN')
    expect(classifyIdentifierType('ABCDEFGHIJKLMNOPQRSTU')).toBe('UNKNOWN')
  })

  it('classifies an observed LLPIN pattern', () => {
    expect(classifyIdentifierType('AAA-3273')).toBe('LLPIN')
  })

  it('classifies a hyphenless candidate as LLPIN for explicit unsupported handling', () => {
    expect(classifyIdentifierType('AAA3273')).toBe('LLPIN')
  })

  it('classifies a misplaced-separator candidate as LLPIN', () => {
    expect(classifyIdentifierType('AAA13273')).toBe('LLPIN')
  })

  it('classifies a malformed LLPIN character as LLPIN', () => {
    expect(classifyIdentifierType('AAA-12A3')).toBe('LLPIN')
  })

  it('does not classify arbitrary hyphenated text as LLPIN', () => {
    expect(classifyIdentifierType('ABC-XYZ')).toBe('UNKNOWN')
  })

  it('does not invent an FLLPIN classification', () => {
    expect(classifyIdentifierType('FLLPIN')).toBe('UNKNOWN')
  })

  it('returns UNKNOWN for an unsupported format', () => {
    expect(classifyIdentifierType('NOT-AN-IDENTIFIER')).toBe('UNKNOWN')
  })
})

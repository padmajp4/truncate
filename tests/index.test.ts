import { describe, it, expect } from 'vitest'
import { truncate } from '../src/index'

describe('truncate', () => {
  it('returns string unchanged if within maxLength', () => {
    expect(truncate('hello world', 20)).toBe('hello world')
  })

  it('returns string unchanged if exactly maxLength', () => {
    expect(truncate('hello', 5)).toBe('hello')
  })

  it('truncates at word boundary by default', () => {
    expect(truncate('hello world foo bar', 10)).toBe('hello...')
  })

  it('truncates mid-word when wordBoundary is false', () => {
    expect(truncate('hello world', 8, { wordBoundary: false })).toBe('hello...')
  })

  it('uses custom suffix', () => {
    expect(truncate('hello world foo', 13, { suffix: ' →' })).toBe('hello world →')
  })

  it('uses empty suffix', () => {
    expect(truncate('hello world', 7, { suffix: '' })).toBe('hello w')
  })

  it('handles suffix longer than maxLength', () => {
    const result = truncate('hello world', 2, { suffix: '...' })
    expect(result.length).toBeLessThanOrEqual(3)
  })

  it('throws RangeError for maxLength <= 0 or non-finite', () => {
    expect(() => truncate('hello', 0)).toThrow(RangeError)
    expect(() => truncate('hello', -1)).toThrow(RangeError)
    expect(() => truncate('hello', Infinity)).toThrow(RangeError)
    expect(() => truncate('hello', NaN)).toThrow(RangeError)
  })

  it('handles empty string', () => {
    expect(truncate('', 10)).toBe('')
  })

  it('handles string with no spaces when wordBoundary is true', () => {
    expect(truncate('helloworldfoobar', 10)).toBe('hellowo...')
  })
})

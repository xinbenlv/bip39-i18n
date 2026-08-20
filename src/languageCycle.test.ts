// Unit coverage for the browser-first locale rotation order.
import { describe, expect, it } from 'vitest'
import { getNextLanguage, orderedLanguageCodes } from './languageCycle'

describe('automatic language cycling', () => {
  it('puts the browser locale first without removing any supported language', () => {
    expect(orderedLanguageCodes('fr')).toEqual([
      'fr',
      'zh-Hans',
      'es',
      'it',
      'ja',
      'ko',
      'en',
    ])
  })

  it('advances in browser-first order and wraps to the browser locale', () => {
    expect(getNextLanguage('fr', 'fr')).toBe('zh-Hans')
    expect(getNextLanguage('fr', 'zh-Hans')).toBe('es')
    expect(getNextLanguage('fr', 'en')).toBe('fr')
  })
})

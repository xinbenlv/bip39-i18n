import { describe, expect, it } from 'vitest'
import { resolveBrowserLanguage, translations } from './i18n'

describe('locale resolution', () => {
  it.each([
    ['zh-TW', 'zh-Hans'],
    ['es-MX', 'es'],
    ['fr-CA', 'fr'],
    ['it-IT', 'it'],
    ['ja-JP', 'ja'],
    ['ko-KR', 'ko'],
    ['en-US', 'en'],
  ] as const)('maps %s to %s', (locale, expected) => {
    expect(resolveBrowserLanguage([locale])).toBe(expected)
  })

  it('falls back to Simplified Chinese when no supported locale matches', () => {
    expect(resolveBrowserLanguage(['de-DE', 'nl-NL'])).toBe('zh-Hans')
  })

  it('provides complete copy for every supported locale', () => {
    expect(Object.keys(translations)).toEqual(
      expect.arrayContaining(['zh-Hans', 'es', 'fr', 'it', 'ja', 'ko', 'en']),
    )
    expect(Object.values(translations).every((copy) => copy.safetyItems.length === 4)).toBe(
      true,
    )
  })

  it('localizes the seedphrase hero message in every supported locale', () => {
    expect(
      Object.fromEntries(
        Object.entries(translations).map(([locale, copy]) => [
          locale,
          `${copy.heroLead} ${copy.heroAccent}`,
        ]),
      ),
    ).toEqual({
      'zh-Hans': '用你的母语， 读懂助记词',
      es: 'Tu frase semilla, en tus lenguas',
      fr: 'Votre phrase de récupération, dans vos langues',
      it: 'La tua frase seed, nelle tue lingue',
      ja: 'あなたの母語で読む シードフレーズ',
      ko: '모국어로 읽는 시드 문구',
      en: 'Seedphrase in your tongues',
    })
  })
})

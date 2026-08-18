import { describe, expect, it } from 'vitest'
import { mnemonicToEntropy } from '@scure/bip39'
import {
  annotatePhrase,
  createPhraseSet,
  isValidPhraseSet,
  splitMnemonic,
} from './mnemonic'

describe('multilingual mnemonic generation', () => {
  it.each([12, 24] as const)('creates a valid %i-word phrase in every language', (count) => {
    const set = createPhraseSet(count)

    expect(isValidPhraseSet(set)).toBe(true)
    expect([set.english, ...set.localized]).toHaveLength(7)
    expect(splitMnemonic(set.english.phrase)).toHaveLength(count)
  })

  it('represents identical entropy in each official wordlist', () => {
    const set = createPhraseSet(12)
    const englishEntropy = mnemonicToEntropy(set.english.phrase, set.english.wordlist)

    for (const localized of set.localized) {
      expect(mnemonicToEntropy(localized.phrase, localized.wordlist)).toEqual(englishEntropy)
    }
  })

  it('maps every localized word index to its English reference word', () => {
    const set = createPhraseSet(12)

    for (const localized of set.localized) {
      for (const annotation of annotatePhrase(localized, set.english.phrase)) {
        expect(annotation.wordlistIndex).toBeGreaterThanOrEqual(0)
        expect(localized.wordlist[annotation.wordlistIndex]).toBe(annotation.word)
        expect(set.english.wordlist[annotation.wordlistIndex]).toBe(
          annotation.englishWord,
        )
      }
    }
  })
})

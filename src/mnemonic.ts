import {
  entropyToMnemonic,
  generateMnemonic,
  mnemonicToEntropy,
  validateMnemonic,
} from '@scure/bip39'
import { wordlist as english } from '@scure/bip39/wordlists/english.js'
import { wordlist as french } from '@scure/bip39/wordlists/french.js'
import { wordlist as italian } from '@scure/bip39/wordlists/italian.js'
import { wordlist as japanese } from '@scure/bip39/wordlists/japanese.js'
import { wordlist as korean } from '@scure/bip39/wordlists/korean.js'
import { wordlist as simplifiedChinese } from '@scure/bip39/wordlists/simplified-chinese.js'
import { wordlist as spanish } from '@scure/bip39/wordlists/spanish.js'

export type WordCount = 12 | 24

export type LanguageCode = 'zh-Hans' | 'es' | 'fr' | 'it' | 'ja' | 'ko' | 'en'

export type LanguagePhrase = {
  code: LanguageCode
  language: string
  nativeName: string
  phrase: string
  wordlist: string[]
}

export type PhraseSet = {
  specimenId: string
  wordCount: WordCount
  english: LanguagePhrase
  localized: LanguagePhrase[]
}

const languageDefinitions = [
  { code: 'es', language: 'Spanish', nativeName: 'Español', wordlist: spanish },
  { code: 'fr', language: 'French', nativeName: 'Français', wordlist: french },
  { code: 'it', language: 'Italian', nativeName: 'Italiano', wordlist: italian },
  { code: 'ja', language: 'Japanese', nativeName: '日本語', wordlist: japanese },
  { code: 'ko', language: 'Korean', nativeName: '한국어', wordlist: korean },
  {
    code: 'zh-Hans',
    language: 'Simplified Chinese',
    nativeName: '简体中文',
    wordlist: simplifiedChinese,
  },
] as const

export const splitMnemonic = (phrase: string) =>
  phrase.trim().split(/[\s\u3000]+/u)

export type AnnotatedWord = {
  word: string
  position: number
  wordlistIndex: number
  englishWord: string
}

export function annotatePhrase(
  phrase: LanguagePhrase,
  englishPhrase: string,
): AnnotatedWord[] {
  const englishWords = splitMnemonic(englishPhrase)

  return splitMnemonic(phrase.phrase).map((word, index) => ({
    word,
    position: index + 1,
    wordlistIndex: phrase.wordlist.indexOf(word),
    englishWord: englishWords[index],
  }))
}

const asPhrase = (
  definition: (typeof languageDefinitions)[number],
  entropy: Uint8Array,
): LanguagePhrase => ({
  ...definition,
  wordlist: definition.wordlist,
  phrase: entropyToMnemonic(entropy, definition.wordlist),
})

export function createPhraseSet(wordCount: WordCount): PhraseSet {
  const strength = wordCount === 12 ? 128 : 256
  const englishPhrase = generateMnemonic(english, strength)
  const entropy = mnemonicToEntropy(englishPhrase, english)
  const specimenId = Array.from(entropy.slice(0, 4))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()

  return {
    specimenId,
    wordCount,
    english: {
      code: 'en',
      language: 'English',
      nativeName: 'English',
      phrase: englishPhrase,
      wordlist: english,
    },
    localized: languageDefinitions.map((definition) => asPhrase(definition, entropy)),
  }
}

export function isValidPhraseSet(set: PhraseSet): boolean {
  const phrases = [set.english, ...set.localized]
  return phrases.every(
    ({ phrase, wordlist }) =>
      validateMnemonic(phrase, wordlist) && splitMnemonic(phrase).length === set.wordCount,
  )
}

// Browser-locale-first automatic language cycling that stops after manual selection.
import { useCallback, useEffect, useState } from 'react'
import type { LanguageCode } from './mnemonic'

const languageOrder: LanguageCode[] = ['zh-Hans', 'es', 'fr', 'it', 'ja', 'ko', 'en']

export function orderedLanguageCodes(preferredLanguage: LanguageCode): LanguageCode[] {
  return [
    preferredLanguage,
    ...languageOrder.filter((language) => language !== preferredLanguage),
  ]
}

export function getNextLanguage(
  preferredLanguage: LanguageCode,
  selectedLanguage: LanguageCode,
): LanguageCode {
  const languages = orderedLanguageCodes(preferredLanguage)
  const selectedIndex = Math.max(0, languages.indexOf(selectedLanguage))
  return languages[(selectedIndex + 1) % languages.length]
}

export function useLanguageCycle(preferredLanguage: LanguageCode, paused: boolean) {
  const [selectedLanguage, setSelectedLanguage] = useState(preferredLanguage)
  const [isCycling, setIsCycling] = useState(true)

  useEffect(() => {
    if (!isCycling || paused) return
    const timer = window.setInterval(() => {
      setSelectedLanguage((selected) => getNextLanguage(preferredLanguage, selected))
    }, 5000)
    return () => window.clearInterval(timer)
  }, [isCycling, paused, preferredLanguage])

  const selectLanguage = useCallback((language: LanguageCode) => {
    setIsCycling(false)
    setSelectedLanguage(language)
  }, [])

  return { isCycling, selectedLanguage, selectLanguage }
}

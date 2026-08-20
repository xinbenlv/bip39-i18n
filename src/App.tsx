import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { resolveBrowserLanguage, translations, type UiCopy } from './i18n'
import { orderedLanguageCodes, useLanguageCycle } from './languageCycle'
import {
  annotatePhrase,
  createPhraseSet,
  splitMnemonic,
  type LanguageCode,
  type LanguagePhrase,
  type PhraseSet,
  type WordCount,
} from './mnemonic'

const githubUrl = 'https://github.com/xinbenlv/bip39-i18n'
type ProtectedAction = () => void | Promise<void>

function orderedPhrases(set: PhraseSet, preferred: LanguageCode): LanguagePhrase[] {
  const phrases = [set.english, ...set.localized]
  const order = orderedLanguageCodes(preferred)
  return order.map((code) => phrases.find((phrase) => phrase.code === code)!)
}

function formatLanguage(template: string, language: string) {
  return template.replace('{language}', language)
}

function EmphasizedCopy({ text, emphasis }: { text: string; emphasis?: string }) {
  if (!emphasis || !text.includes(emphasis)) return text
  const [before, after] = text.split(emphasis)
  return (
    <>
      {before}<strong>{emphasis}</strong>{after}
    </>
  )
}

function WarningMark() {
  return (
    <svg aria-hidden="true" className="warning-mark" viewBox="0 0 64 64">
      <path d="M32 5 60 56H4L32 5Z" />
      <path d="M32 21v18" />
      <circle cx="32" cy="47" r="2.2" />
    </svg>
  )
}

function GitHubMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path
        clipRule="evenodd"
        d="M12 .7C5.65.7.5 5.85.5 12.2c0 5.08 3.3 9.4 7.87 10.92.58.1.79-.25.79-.56v-2.23c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18A10.95 10.95 0 0 1 12 6.16c.98 0 1.95.13 2.86.38 2.19-1.49 3.15-1.18 3.15-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.27 5.68.42.36.78 1.07.78 2.16v3.22c0 .31.21.67.79.56a11.51 11.51 0 0 0 7.89-10.92C23.5 5.85 18.35.7 12 .7Z"
        fillRule="evenodd"
      />
    </svg>
  )
}

function ConsentGate({ onAccept, ui }: { onAccept: () => void; ui: UiCopy }) {
  const [agreed, setAgreed] = useState(false)
  const checkboxRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    checkboxRef.current?.focus()
    document.body.classList.add('is-gated')
    return () => document.body.classList.remove('is-gated')
  }, [])

  return (
    <main className="consent-gate" data-testid="consent-gate">
      <div className="hazard-stripes" aria-hidden="true" />
      <section
        aria-describedby="warning-detail"
        aria-labelledby="warning-title"
        aria-modal="true"
        className="warning-panel"
        role="dialog"
      >
        <div className="warning-kicker">
          <WarningMark />
          <span>{ui.warning.kicker}</span>
          <span>01 / 01</span>
        </div>

        <div className="warning-copy">
          <p className="eyebrow">{ui.warning.before}</p>
          <h1 id="warning-title">
            {ui.warning.titleLead} <em>{ui.warning.titleAccent}</em>
            {ui.warning.titleTail && (
              <>
                <br />
                {' '}{ui.warning.titleTail}
              </>
            )}
          </h1>
          <p id="warning-detail">{ui.warning.detail}</p>
        </div>

        <div className="agreement-block">
          <label className="agreement-label">
            <input
              checked={agreed}
              onChange={(event) => setAgreed(event.target.checked)}
              ref={checkboxRef}
              type="checkbox"
            />
            <span className="custom-check" aria-hidden="true" />
            <span>
              {ui.warning.agreementLead} <strong>{ui.warning.agreementStrong}</strong>{' '}
              {ui.warning.agreementTail}
            </span>
          </label>

          <button
            className="enter-button"
            data-testid="consent-accept"
            disabled={!agreed}
            onClick={onAccept}
            type="button"
          >
            <span>{ui.warning.enter}</span>
            <span aria-hidden="true">↗</span>
          </button>
        </div>

        <p className="warning-footnote">{ui.warning.footnote}</p>
      </section>
    </main>
  )
}

function WordGrid({
  phrase,
  englishPhrase,
  ui,
}: {
  phrase: LanguagePhrase
  englishPhrase: string
  ui: UiCopy
}) {
  const showAnnotations = phrase.code !== 'en'
  const words = annotatePhrase(phrase, englishPhrase)

  return (
    <ol className="word-grid">
      {words.map(({ word, position, wordlistIndex, englishWord }) => {
        const tooltipId = `word-note-${phrase.code}-${position}`
        return (
          <li
            aria-describedby={showAnnotations ? tooltipId : undefined}
            className={showAnnotations ? 'has-word-tooltip' : undefined}
            key={`${position}-${word}`}
            tabIndex={showAnnotations ? 0 : undefined}
          >
            <span className="word-number">{String(position).padStart(2, '0')}</span>
            <span className="word-value">{word}</span>
            {showAnnotations && (
              <span className="word-tooltip" id={tooltipId} role="tooltip">
                <span>
                  <small>{ui.bip39Index}</small>
                  <strong>
                    0x{wordlistIndex.toString(16).toUpperCase().padStart(3, '0')}
                  </strong>
                  <em>{wordlistIndex} · {ui.zeroBased}</em>
                </span>
                <span>
                  <small>{ui.englishReference}</small>
                  <strong lang="en">{englishWord}</strong>
                </span>
              </span>
            )}
          </li>
        )
      })}
    </ol>
  )
}

function CopyButton({
  phrase,
  language,
  copied,
  onCopy,
  ui,
}: {
  phrase: string
  language: string
  copied: boolean
  onCopy: (phrase: string, language: string) => void
  ui: UiCopy
}) {
  return (
    <button
      aria-label={`${ui.copyDemo}: ${language}`}
      className="copy-button"
      data-testid="copy-button"
      onClick={() => onCopy(phrase, language)}
      type="button"
    >
      {copied ? ui.copied : ui.copyDemo}
      <span aria-hidden="true">{copied ? '✓' : '↗'}</span>
    </button>
  )
}

function PhrasePanel({
  phrase,
  englishPhrase,
  isReference,
  copiedLanguage,
  onCopy,
  ui,
}: {
  phrase: LanguagePhrase
  englishPhrase: string
  isReference: boolean
  copiedLanguage: string | null
  onCopy: (value: string, language: string) => void
  ui: UiCopy
}) {
  return (
    <article
      aria-labelledby={`language-tab-${phrase.code}`}
      className={`active-phrase language-${phrase.code} ${isReference ? 'is-reference' : ''}`}
      id="active-language-panel"
      role="tabpanel"
    >
      <header className="active-phrase-header">
        <div>
          <p>{isReference ? ui.reference : `BIP39 · ${phrase.nativeName}`}</p>
          <h2 lang={phrase.code}>{isReference ? ui.referenceTitle : phrase.nativeName}</h2>
        </div>
        <span className={isReference ? 'reference-stamp' : 'language-index'}>
          {isReference ? ui.referenceStamp : `L—${phrase.code.toUpperCase()}`}
        </span>
      </header>
      <WordGrid englishPhrase={englishPhrase} phrase={phrase} ui={ui} />
      <div className="phrase-reading">
        <span>{ui.readingView}</span>
        <div className="phrase-reading-lines">
          <p data-testid="continuous-reading" lang={phrase.code}>
            {splitMnemonic(phrase.phrase).join(' ')}
          </p>
          {!isReference && (
            <div className="english-reading-reference" data-testid="english-reading-reference">
              <span>{ui.englishReference}</span>
              <p lang="en">{splitMnemonic(englishPhrase).join(' ')}</p>
            </div>
          )}
        </div>
      </div>
      <footer className="active-phrase-footer">
        <p>
          {isReference
            ? ui.referenceDescription
            : formatLanguage(ui.localizedDescription, phrase.nativeName)}
        </p>
        <CopyButton
          copied={copiedLanguage === phrase.language}
          language={phrase.nativeName}
          onCopy={onCopy}
          phrase={phrase.phrase}
          ui={ui}
        />
      </footer>
    </article>
  )
}

function DemoApp({
  isLanguageCycling,
  preferredLanguage,
  requestConsent,
  selectedLanguage,
  selectLanguage,
}: {
  isLanguageCycling: boolean
  preferredLanguage: LanguageCode
  requestConsent: (action: ProtectedAction) => void
  selectedLanguage: LanguageCode
  selectLanguage: (language: LanguageCode) => void
}) {
  const [wordCount, setWordCount] = useState<WordCount>(12)
  const [phraseSet, setPhraseSet] = useState(() => createPhraseSet(12))
  const [copiedLanguage, setCopiedLanguage] = useState<string | null>(null)
  const copyTimer = useRef<number | undefined>(undefined)
  const previousLanguage = useRef(selectedLanguage)
  const tabListRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const ui = translations[selectedLanguage]

  const languagePhrases = orderedPhrases(phraseSet, preferredLanguage)
  const selectedIndex = Math.max(
    0,
    languagePhrases.findIndex((phrase) => phrase.code === selectedLanguage),
  )
  const selectedPhrase = languagePhrases[selectedIndex]

  useEffect(
    () => () => {
      window.clearTimeout(copyTimer.current)
    },
    [],
  )

  useEffect(() => {
    const languageChanged = previousLanguage.current !== selectedLanguage
    previousLanguage.current = selectedLanguage
    if (!languageChanged || !isLanguageCycling) return

    const activeTab = tabRefs.current[selectedIndex]
    const tabList = tabListRef.current
    if (!activeTab || !tabList) return
    tabList.scrollTo({
      behavior: 'smooth',
      left: activeTab.offsetLeft - (tabList.clientWidth - activeTab.offsetWidth) / 2,
    })
  }, [isLanguageCycling, selectedIndex, selectedLanguage])

  const regenerate = (count = wordCount) => {
    setPhraseSet(createPhraseSet(count))
    setCopiedLanguage(null)
  }

  const selectWordCount = (count: WordCount) => {
    requestConsent(() => {
      setWordCount(count)
      regenerate(count)
    })
  }

  const moveLanguageTab = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null

    if (event.key === 'ArrowRight') nextIndex = (index + 1) % languagePhrases.length
    if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + languagePhrases.length) % languagePhrases.length
    }
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = languagePhrases.length - 1

    if (nextIndex === null) return
    event.preventDefault()
    selectLanguage(languagePhrases[nextIndex].code)
    tabRefs.current[nextIndex]?.focus()
  }

  const copyPhrase = (phrase: string, language: string) => {
    requestConsent(async () => {
      try {
        await navigator.clipboard.writeText(phrase)
        setCopiedLanguage(language)
        window.clearTimeout(copyTimer.current)
        copyTimer.current = window.setTimeout(() => setCopiedLanguage(null), 1800)
      } catch {
        setCopiedLanguage(null)
      }
    })
  }

  return (
    <main className="site-shell">
      <div className="top-warning" role="note">
        <span>⚠</span>
        <strong>{ui.unsafeLabel}</strong>
        <span>{ui.unsafeText}</span>
      </div>

      <header className="masthead">
        <a className="wordmark" href="#top" aria-label={`${ui.brand} — ${ui.backToTop}`}>
          <span className="wordmark-logo" aria-hidden="true">
            <img alt="" src="/mmt-wallet-logo.png" />
          </span>
          <span>{ui.brand}</span>
        </a>
        <div className="masthead-actions">
          <div className="edition-note">
            <span>{ui.browserSpecimen}</span>
            <span>{ui.edition}</span>
          </div>
          <a
            className="github-star"
            href={githubUrl}
            rel="noreferrer"
            target="_blank"
          >
            <GitHubMark />
            <span>{ui.starOnGitHub}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <section className="hero" id="top">
        <p className="eyebrow">{ui.heroEyebrow}</p>
        <h1>
          {ui.heroLead}
          <br />
          <em>{ui.heroAccent}</em>
        </h1>
        <div className="hero-note">
          <span className="note-rule" aria-hidden="true" />
          <p>{ui.heroNote}</p>
        </div>
      </section>

      <section className="control-desk" aria-label={ui.phraseLength}>
        <div className="control-group">
          <span className="control-label">{ui.phraseLength}</span>
          <div className="segmented-control">
            {([12, 24] as const).map((count) => (
              <button
                aria-pressed={wordCount === count}
                className={wordCount === count ? 'is-active' : ''}
                key={count}
                onClick={() => selectWordCount(count)}
                type="button"
              >
                {count} {ui.words}
              </button>
            ))}
          </div>
        </div>

        <div className="specimen-data">
          <span>{ui.specimen}</span>
          <strong>#{phraseSet.specimenId}</strong>
        </div>

        <button
          className="regenerate-button"
          data-testid="regenerate-button"
          onClick={() => requestConsent(() => regenerate())}
          type="button"
        >
          <span className="regenerate-icon" aria-hidden="true">↻</span>
          {ui.generate}
        </button>
      </section>

      <section className="language-browser">
        <div className="language-browser-heading">
          <div className="section-label">
            <span>00—06</span>
            <span>{ui.chooseLanguage}</span>
          </div>
          <div className="language-browser-copy">
            <p>{ui.languageExplanation}</p>
            <p className="hover-hint">↳ {ui.hoverHint}</p>
          </div>
        </div>

        <div
          aria-label={ui.chooseLanguage}
          className="language-tabs"
          data-testid="language-tabs"
          ref={tabListRef}
          role="tablist"
        >
          {languagePhrases.map((phrase, index) => {
            const isSelected = phrase.code === selectedPhrase.code
            return (
              <button
                aria-controls="active-language-panel"
                aria-selected={isSelected}
                className={isSelected ? 'is-active' : ''}
                id={`language-tab-${phrase.code}`}
                key={phrase.code}
                onClick={() => selectLanguage(phrase.code)}
                onKeyDown={(event) => moveLanguageTab(event, index)}
                ref={(element) => {
                  tabRefs.current[index] = element
                }}
                role="tab"
                tabIndex={isSelected ? 0 : -1}
                type="button"
              >
                <span className="tab-index">{String(index).padStart(2, '0')}</span>
                <strong lang={phrase.code}>{phrase.nativeName}</strong>
                <span>{phrase.code === 'en' ? ui.reference : 'BIP39'}</span>
              </button>
            )
          })}
        </div>

        <PhrasePanel
          copiedLanguage={copiedLanguage}
          englishPhrase={phraseSet.english.phrase}
          isReference={selectedPhrase.code === 'en'}
          key={`${phraseSet.specimenId}-${selectedPhrase.code}`}
          onCopy={copyPhrase}
          phrase={selectedPhrase}
          ui={ui}
        />
      </section>

      <aside className="safety-ledger">
        <div className="ledger-heading">
          <WarningMark />
          <div>
            <p>{ui.safetyKicker}</p>
            <h2>{ui.safetyTitle}</h2>
          </div>
        </div>
        <div className="ledger-list">
          {ui.safetyItems.map((item, index) => (
            <p key={item}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {item}
            </p>
          ))}
        </div>
      </aside>

      <footer className="site-footer">
        <div>
          <span>{ui.brand}</span>
          <span>{ui.footerStudy}</span>
        </div>
        <p>
          <EmphasizedCopy
            emphasis={ui.maintainerEmphasis}
            text={ui.maintainerNote}
          />
        </p>
        <a href="#top">{ui.backToTop}</a>
      </footer>

      <div aria-live="polite" className="sr-only">
        {copiedLanguage ? `${copiedLanguage}: ${ui.copied}` : ''}
      </div>
    </main>
  )
}

export default function App() {
  const [preferredLanguage] = useState<LanguageCode>(() => resolveBrowserLanguage())
  const [consented, setConsented] = useState(false)
  const [showConsentGate, setShowConsentGate] = useState(false)
  const { isCycling, selectedLanguage, selectLanguage } = useLanguageCycle(
    preferredLanguage,
    showConsentGate,
  )
  const pendingActionRef = useRef<ProtectedAction | null>(null)
  const pageStageRef = useRef<HTMLDivElement>(null)
  const ui = translations[selectedLanguage]

  useEffect(() => {
    document.documentElement.lang = selectedLanguage
    document.title = ui.metaTitle
  }, [selectedLanguage, ui.metaTitle])

  useEffect(() => {
    const pageStage = pageStageRef.current
    if (showConsentGate) pageStage?.setAttribute('inert', '')
    else pageStage?.removeAttribute('inert')
  }, [showConsentGate])

  const requestConsent = useCallback((action: ProtectedAction) => {
    if (consented) {
      void action()
      return
    }

    pendingActionRef.current = action
    setShowConsentGate(true)
  }, [consented])

  const acceptConsent = useCallback(() => {
    const pendingAction = pendingActionRef.current
    pendingActionRef.current = null
    setConsented(true)
    setShowConsentGate(false)
    void pendingAction?.()
  }, [])

  return (
    <>
      <div
        aria-hidden={showConsentGate}
        className={`page-stage ${showConsentGate ? 'is-obscured' : ''}`}
        ref={pageStageRef}
      >
        <DemoApp
          isLanguageCycling={isCycling}
          preferredLanguage={preferredLanguage}
          requestConsent={requestConsent}
          selectLanguage={selectLanguage}
          selectedLanguage={selectedLanguage}
        />
      </div>
      {showConsentGate && (
        <ConsentGate onAccept={acceptConsent} ui={ui} />
      )}
    </>
  )
}

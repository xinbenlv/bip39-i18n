import type { LanguageCode } from './mnemonic'

export type UiCopy = {
  metaTitle: string
  warning: {
    kicker: string
    before: string
    titleLead: string
    titleAccent: string
    titleTail: string
    detail: string
    agreementLead: string
    agreementStrong: string
    agreementTail: string
    enter: string
    footnote: string
  }
  unsafeLabel: string
  unsafeText: string
  brand: string
  browserSpecimen: string
  edition: string
  starOnGitHub: string
  heroEyebrow: string
  heroLead: string
  heroAccent: string
  heroNote: string
  phraseLength: string
  words: string
  specimen: string
  generate: string
  chooseLanguage: string
  languageExplanation: string
  hoverHint: string
  readingView: string
  reference: string
  referenceTitle: string
  referenceStamp: string
  referenceDescription: string
  localizedDescription: string
  copyDemo: string
  copied: string
  bip39Index: string
  englishReference: string
  zeroBased: string
  safetyKicker: string
  safetyTitle: string
  safetyItems: [string, string, string, string]
  footerStudy: string
  maintainerNote: string
  maintainerEmphasis?: string
  backToTop: string
}

export const translations: Record<LanguageCode, UiCopy> = {
  'zh-Hans': {
    metaTitle: '母语助记词',
    warning: {
      kicker: '强制安全提示',
      before: '进入之前',
      titleLead: '仅供',
      titleAccent: '演示',
      titleTail: '',
      detail:
        '下一页显示的每个词都会暴露给此浏览器、浏览器扩展、剪贴板、截图以及身边的人。真实钱包的助记词绝不能在这样的网站中生成。',
      agreementLead: '我同意',
      agreementStrong: '绝不使用',
      agreementTail: '这里生成的任何助记词来保护真实钱包、账户、身份或资金。',
      enter: '我已理解——进入演示',
      footnote: '仅供教学演示 · 刷新后需要重新确认',
    },
    unsafeLabel: '故意不安全',
    unsafeText: '绝对不要使用这组样例助记词来保管加密资产',
    brand: '母语助记词',
    browserSpecimen: '浏览器样本',
    edition: '2026 版',
    starOnGitHub: '在 GitHub 上点 Star',
    heroEyebrow: '同一熵值 · 七套官方词表',
    heroLead: '用你的母语，',
    heroAccent: '读懂助记词',
    heroNote: '观察同一个随机 BIP39 熵值如何在六种语言中呈现，并保留英文作为参考备份。',
    phraseLength: '助记词长度',
    words: '个词',
    specimen: '样本',
    generate: '生成另一个样本',
    chooseLanguage: '选择一种语言',
    languageExplanation: '大多数人只需要一套词表。切换标签即可比较同一熵值在不同官方 BIP39 词表中的表示。',
    hoverHint: '将鼠标悬停在非英文词上，或用键盘聚焦，即可查看它的 BIP39 索引和对应英文词。',
    readingView: '连续阅读',
    reference: '英文备份',
    referenceTitle: '英文参考副本',
    referenceStamp: '备份 / EN',
    referenceDescription: '英文是参考备份。其他标签都使用各自的官方词表编码完全相同的熵值。',
    localizedDescription: '这不是翻译。请只使用官方 {language} BIP39 词表解码这些词。',
    copyDemo: '复制演示词组',
    copied: '已复制',
    bip39Index: 'BIP39 索引',
    englishReference: '对应英文',
    zeroBased: '从 0 开始',
    safetyKicker: '请再读一遍',
    safetyTitle: '请勿使用本助记词',
    safetyItems: [
      '在普通网页浏览器中生成。',
      '浏览器扩展、截屏和剪贴板记录都可能看到。',
      '明确作为可丢弃的教学数据展示。',
      '绝不要导入、充值、保存或重复使用这里的任何词组。',
    ],
    footerStudy: '教育性界面研究',
    maintainerNote: '使用官方 BIP39 词表。BIP39 库维护者不建议在真实应用中使用非英文词表，但我们他妈的不同意。',
    maintainerEmphasis: '他妈的',
    backToTop: '返回顶部 ↑',
  },
  es: {
    metaTitle: 'Mnemónico en mi lengua materna',
    warning: {
      kicker: 'Aviso de seguridad obligatorio',
      before: 'Antes de entrar',
      titleLead: 'Solo',
      titleAccent: 'para',
      titleTail: 'demostración',
      detail: 'Cada frase de la pantalla siguiente queda expuesta al navegador, sus extensiones, el portapapeles, las capturas y las personas cercanas. Una semilla real nunca debe generarse en un sitio web como este.',
      agreementLead: 'Acepto',
      agreementStrong: 'no usar',
      agreementTail: 'ningún mnemónico generado aquí para una cartera, cuenta, identidad o fondos reales.',
      enter: 'Lo entiendo — entrar en la demo',
      footnote: 'Solo demostración educativa · al recargar se pide permiso de nuevo',
    },
    unsafeLabel: 'Inseguro a propósito',
    unsafeText: 'Nunca uses estas palabras para proteger algo de valor.',
    brand: 'Mnemónico en mi lengua materna',
    browserSpecimen: 'Muestra del navegador',
    edition: 'Edición 2026',
    starOnGitHub: 'Dale una estrella en GitHub',
    heroEyebrow: 'La misma entropía · siete listas oficiales',
    heroLead: 'Tu frase semilla,',
    heroAccent: 'en tus lenguas',
    heroNote: 'Un estudio visual de cómo una entropía BIP39 aleatoria aparece en seis idiomas, con el inglés como copia de referencia.',
    phraseLength: 'Longitud de la frase',
    words: 'palabras',
    specimen: 'Muestra',
    generate: 'Generar otra muestra',
    chooseLanguage: 'Elige una lengua',
    languageExplanation: 'La mayoría solo necesita una lista. Cambia de pestaña para comparar la misma entropía en otra lista BIP39 oficial.',
    hoverHint: 'Pasa el cursor o enfoca una palabra no inglesa para ver su índice BIP39 y la referencia inglesa.',
    readingView: 'Lectura continua',
    reference: 'Referencia',
    referenceTitle: 'Tu copia de referencia',
    referenceStamp: 'Copia / EN',
    referenceDescription: 'El inglés es la copia de referencia. Las demás pestañas codifican la misma entropía con su lista oficial.',
    localizedDescription: 'No es una traducción. Decodifica estas palabras solo con la lista BIP39 oficial de {language}.',
    copyDemo: 'Copiar demo',
    copied: 'Copiado',
    bip39Index: 'Índice BIP39',
    englishReference: 'Referencia inglesa',
    zeroBased: 'base 0',
    safetyKicker: 'Léelo dos veces',
    safetyTitle: 'Una muestra no es un secreto.',
    safetyItems: ['Generada en un navegador normal.', 'Visible para extensiones, capturas y el historial del portapapeles.', 'Presentada como datos educativos y desechables.', 'Nunca importes, financies, guardes ni reutilices una frase mostrada aquí.'],
    footerStudy: 'Estudio educativo de interfaz',
    maintainerNote: 'Usa listas BIP39 oficiales. Sus mantenedores desaconsejan las listas no inglesas en aplicaciones reales. Con todo respeto, la lengua materna también cuenta: no estamos de acuerdo.',
    backToTop: 'Volver arriba ↑',
  },
  fr: {
    metaTitle: 'Mnémonique dans ma langue maternelle',
    warning: {
      kicker: 'Avertissement de sécurité obligatoire',
      before: 'Avant d’entrer',
      titleLead: 'Démonstration',
      titleAccent: 'uniquement',
      titleTail: '',
      detail: 'Chaque phrase de l’écran suivant est exposée au navigateur, à ses extensions, au presse-papiers, aux captures et aux personnes proches. Une vraie phrase de récupération ne doit jamais être générée sur un tel site.',
      agreementLead: 'J’accepte de',
      agreementStrong: 'ne jamais utiliser',
      agreementTail: 'un mnémonique généré ici pour un portefeuille, un compte, une identité ou des fonds réels.',
      enter: 'J’ai compris — entrer dans la démo',
      footnote: 'Démonstration éducative uniquement · accord redemandé après actualisation',
    },
    unsafeLabel: 'Dangereux par conception',
    unsafeText: 'N’utilisez jamais ces mots pour protéger quoi que ce soit de valeur.',
    brand: 'Mnémonique dans ma langue maternelle',
    browserSpecimen: 'Spécimen navigateur',
    edition: 'Édition 2026',
    starOnGitHub: 'Ajouter une étoile sur GitHub',
    heroEyebrow: 'Même entropie · sept listes officielles',
    heroLead: 'Votre phrase de récupération,',
    heroAccent: 'dans vos langues',
    heroNote: 'Une étude visuelle d’une même entropie BIP39 aléatoire dans six langues, avec l’anglais comme référence.',
    phraseLength: 'Longueur de la phrase',
    words: 'mots',
    specimen: 'Spécimen',
    generate: 'Générer un autre spécimen',
    chooseLanguage: 'Choisir une langue',
    languageExplanation: 'La plupart des personnes n’ont besoin que d’une liste. Changez d’onglet pour comparer la même entropie dans une autre liste BIP39 officielle.',
    hoverHint: 'Survolez ou ciblez un mot non anglais pour afficher son indice BIP39 et sa référence anglaise.',
    readingView: 'Lecture continue',
    reference: 'Référence',
    referenceTitle: 'Votre copie de référence',
    referenceStamp: 'Copie / EN',
    referenceDescription: 'L’anglais est la référence. Tous les autres onglets encodent la même entropie avec leur liste officielle.',
    localizedDescription: 'Ceci n’est pas une traduction. Décodez ces mots uniquement avec la liste BIP39 officielle en {language}.',
    copyDemo: 'Copier la démo',
    copied: 'Copié',
    bip39Index: 'Indice BIP39',
    englishReference: 'Référence anglaise',
    zeroBased: 'base 0',
    safetyKicker: 'À lire deux fois',
    safetyTitle: 'Un spécimen n’est pas un secret.',
    safetyItems: ['Généré dans un navigateur ordinaire.', 'Visible par les extensions, les captures et l’historique du presse-papiers.', 'Présenté comme donnée éducative et jetable.', 'N’importez, ne financez, n’enregistrez et ne réutilisez jamais une phrase affichée ici.'],
    footerStudy: 'Étude d’interface éducative',
    maintainerNote: 'Utilise les listes BIP39 officielles. Les mainteneurs déconseillent les listes non anglaises pour les applications réelles. Avec tout le respect dû, notre langue maternelle a son mot à dire : nous ne sommes pas d’accord.',
    backToTop: 'Retour en haut ↑',
  },
  it: {
    metaTitle: 'Mnemonico nella mia lingua madre',
    warning: {
      kicker: 'Avviso di sicurezza obbligatorio',
      before: 'Prima di entrare',
      titleLead: 'Solo',
      titleAccent: 'a scopo',
      titleTail: 'dimostrativo',
      detail: 'Ogni frase nella schermata successiva è esposta al browser, alle estensioni, agli appunti, agli screenshot e alle persone vicine. Una vera frase seed non deve mai essere generata su un sito come questo.',
      agreementLead: 'Accetto di',
      agreementStrong: 'non usare',
      agreementTail: 'alcun mnemonico generato qui per wallet, account, identità o fondi reali.',
      enter: 'Ho capito — entra nella demo',
      footnote: 'Solo dimostrazione educativa · al refresh serve un nuovo consenso',
    },
    unsafeLabel: 'Insicuro per scelta',
    unsafeText: 'Non usare mai queste parole per proteggere qualcosa di valore.',
    brand: 'Mnemonico nella mia lingua madre',
    browserSpecimen: 'Campione nel browser',
    edition: 'Edizione 2026',
    starOnGitHub: 'Metti una stella su GitHub',
    heroEyebrow: 'Stessa entropia · sette liste ufficiali',
    heroLead: 'La tua frase seed,',
    heroAccent: 'nelle tue lingue',
    heroNote: 'Uno studio visivo della stessa entropia BIP39 casuale in sei lingue, con l’inglese come riferimento.',
    phraseLength: 'Lunghezza frase',
    words: 'parole',
    specimen: 'Campione',
    generate: 'Genera un altro campione',
    chooseLanguage: 'Scegli una lingua',
    languageExplanation: 'La maggior parte delle persone usa una sola lista. Cambia scheda per confrontare la stessa entropia in un’altra lista BIP39 ufficiale.',
    hoverHint: 'Passa il mouse o porta il focus su una parola non inglese per vedere l’indice BIP39 e il riferimento inglese.',
    readingView: 'Lettura continua',
    reference: 'Riferimento',
    referenceTitle: 'La tua copia di riferimento',
    referenceStamp: 'Copia / EN',
    referenceDescription: 'L’inglese è la copia di riferimento. Le altre schede codificano la stessa entropia con la rispettiva lista ufficiale.',
    localizedDescription: 'Non è una traduzione. Decodifica queste parole solo con la lista BIP39 ufficiale {language}.',
    copyDemo: 'Copia demo',
    copied: 'Copiato',
    bip39Index: 'Indice BIP39',
    englishReference: 'Riferimento inglese',
    zeroBased: 'base 0',
    safetyKicker: 'Leggilo due volte',
    safetyTitle: 'Un campione non è un segreto.',
    safetyItems: ['Generato in un normale browser.', 'Visibile a estensioni, screenshot e cronologia degli appunti.', 'Presentato come dato educativo e usa e getta.', 'Non importare, finanziare, salvare o riutilizzare mai una frase mostrata qui.'],
    footerStudy: 'Studio educativo dell’interfaccia',
    maintainerNote: 'Usa liste BIP39 ufficiali. I manutentori sconsigliano le liste non inglesi nelle applicazioni reali. Con tutto il rispetto, la lingua madre ha voce in capitolo: non siamo d’accordo.',
    backToTop: 'Torna su ↑',
  },
  ja: {
    metaTitle: '母語で読むニーモニック',
    warning: {
      kicker: '必須の安全警告',
      before: '入る前に',
      titleLead: 'デモ',
      titleAccent: '専用',
      titleTail: '',
      detail: '次の画面に表示されるフレーズは、ブラウザ、拡張機能、クリップボード、スクリーンショット、周囲の人に見える可能性があります。本物のウォレット用シードをこのようなウェブサイトで生成してはいけません。',
      agreementLead: 'ここで生成されたニーモニックを、実際のウォレット、アカウント、ID、資金に',
      agreementStrong: '使用しない',
      agreementTail: 'ことに同意します。',
      enter: '理解しました — デモに入る',
      footnote: '教育用デモのみ · 再読み込み後は再確認が必要です',
    },
    unsafeLabel: '意図的に安全ではありません',
    unsafeText: '価値のあるものを守るために、これらの単語を使わないでください。',
    brand: '母語で読むニーモニック',
    browserSpecimen: 'ブラウザ標本',
    edition: '2026年版',
    starOnGitHub: 'GitHub でスター',
    heroEyebrow: '同じエントロピー · 7つの公式単語リスト',
    heroLead: 'あなたの母語で読む',
    heroAccent: 'シードフレーズ',
    heroNote: 'ひとつのランダムな BIP39 エントロピーを6言語で表示し、英語を参照用バックアップとして残します。',
    phraseLength: 'フレーズの長さ',
    words: '語',
    specimen: '標本',
    generate: '別の標本を生成',
    chooseLanguage: '言語をひとつ選ぶ',
    languageExplanation: '通常必要なのは1つのリストだけです。タブを切り替えると、同じエントロピーを別の公式 BIP39 リストで比較できます。',
    hoverHint: '英語以外の単語にカーソルを合わせるかフォーカスすると、BIP39 インデックスと対応する英単語が表示されます。',
    readingView: '連続表示',
    reference: '参照',
    referenceTitle: '英語の参照コピー',
    referenceStamp: 'バックアップ / EN',
    referenceDescription: '英語は参照用バックアップです。他のタブも、それぞれの公式リストで同じエントロピーを符号化しています。',
    localizedDescription: 'これは翻訳ではありません。公式の {language} BIP39 リストだけで復号してください。',
    copyDemo: 'デモをコピー',
    copied: 'コピー済み',
    bip39Index: 'BIP39 インデックス',
    englishReference: '対応する英単語',
    zeroBased: '0始まり',
    safetyKicker: 'もう一度読んでください',
    safetyTitle: '標本は秘密ではありません。',
    safetyItems: ['通常のウェブブラウザで生成されます。', '拡張機能、画面キャプチャ、クリップボード履歴から見えます。', '使い捨ての教育用データとして提示しています。', 'ここに表示されたフレーズをインポート、入金、保存、再利用しないでください。'],
    footerStudy: '教育用インターフェース研究',
    maintainerNote: '公式 BIP39 単語リストを使用しています。ライブラリの保守者は実用での非英語リストを推奨していません。それでも母語には母語の言い分があります。敬意を込めて、私たちは同意しません。',
    backToTop: '先頭へ ↑',
  },
  ko: {
    metaTitle: '나의 모국어로 보는 니모닉',
    warning: {
      kicker: '필수 안전 경고',
      before: '들어가기 전에',
      titleLead: '데모',
      titleAccent: '전용',
      titleTail: '',
      detail: '다음 화면의 모든 문구는 브라우저, 확장 프로그램, 클립보드, 스크린샷 및 주변 사람에게 노출될 수 있습니다. 실제 지갑의 시드 문구를 이런 웹사이트에서 생성해서는 안 됩니다.',
      agreementLead: '여기서 생성된 니모닉을 실제 지갑, 계정, 신원 또는 자금에',
      agreementStrong: '사용하지 않을',
      agreementTail: '것에 동의합니다.',
      enter: '이해했습니다 — 데모 입장',
      footnote: '교육용 데모 전용 · 새로고침하면 다시 동의해야 합니다',
    },
    unsafeLabel: '의도적으로 안전하지 않음',
    unsafeText: '가치 있는 것을 보호하는 데 이 단어들을 사용하지 마세요.',
    brand: '나의 모국어로 보는 니모닉',
    browserSpecimen: '브라우저 표본',
    edition: '2026 에디션',
    starOnGitHub: 'GitHub에서 스타',
    heroEyebrow: '같은 엔트로피 · 7개의 공식 단어 목록',
    heroLead: '모국어로 읽는',
    heroAccent: '시드 문구',
    heroNote: '하나의 무작위 BIP39 엔트로피가 여섯 언어에서 어떻게 보이는지 살펴보고, 영어를 참조 백업으로 유지합니다.',
    phraseLength: '문구 길이',
    words: '단어',
    specimen: '표본',
    generate: '새 표본 생성',
    chooseLanguage: '언어 하나 선택',
    languageExplanation: '대부분은 하나의 목록만 필요합니다. 탭을 바꾸면 동일한 엔트로피를 다른 공식 BIP39 목록과 비교할 수 있습니다.',
    hoverHint: '영어가 아닌 단어에 마우스를 올리거나 포커스하면 BIP39 인덱스와 대응 영어 단어를 볼 수 있습니다.',
    readingView: '이어 읽기',
    reference: '참조',
    referenceTitle: '영어 참조 사본',
    referenceStamp: '백업 / EN',
    referenceDescription: '영어는 참조 백업입니다. 다른 탭도 각 공식 목록으로 동일한 엔트로피를 인코딩합니다.',
    localizedDescription: '번역이 아닙니다. 공식 {language} BIP39 목록으로만 이 단어들을 해석하세요.',
    copyDemo: '데모 복사',
    copied: '복사됨',
    bip39Index: 'BIP39 인덱스',
    englishReference: '대응 영어',
    zeroBased: '0부터 시작',
    safetyKicker: '두 번 읽어 주세요',
    safetyTitle: '표본은 비밀이 아닙니다.',
    safetyItems: ['일반 웹 브라우저에서 생성됩니다.', '확장 프로그램, 화면 캡처 및 클립보드 기록에 보입니다.', '폐기 가능한 교육용 데이터로 표시됩니다.', '여기에 표시된 문구를 가져오거나, 자금을 넣거나, 저장하거나, 재사용하지 마세요.'],
    footerStudy: '교육용 인터페이스 연구',
    maintainerNote: '공식 BIP39 단어 목록을 사용합니다. 라이브러리 관리자는 실제 앱에서 비영어 목록 사용을 권장하지 않습니다. 그래도 모국어에는 할 말이 있습니다. 정중히 동의하지 않습니다.',
    backToTop: '맨 위로 ↑',
  },
  en: {
    metaTitle: 'Mnemonic in My Mother’s Tongue',
    warning: {
      kicker: 'Mandatory safety notice',
      before: 'Before you enter',
      titleLead: 'For',
      titleAccent: 'Demo',
      titleTail: 'Only',
      detail: 'Every phrase on the next screen is exposed to this browser, its extensions, your clipboard, screenshots, and anyone nearby. A real wallet seed must never be generated on a website like this.',
      agreementLead: 'I agree that I will',
      agreementStrong: 'not use',
      agreementTail: 'any mnemonic generated here for a real wallet, account, identity, or funds.',
      enter: 'I understand — enter the demo',
      footnote: 'Educational specimen only · refresh requires consent again',
    },
    unsafeLabel: 'Unsafe by design',
    unsafeText: 'Never use these words to secure anything of value.',
    brand: 'Mnemonic in My Mother’s Tongue',
    browserSpecimen: 'Browser specimen',
    edition: 'Edition 2026',
    starOnGitHub: 'Star this repo on GitHub',
    heroEyebrow: 'Same entropy · seven official wordlists',
    heroLead: 'Seedphrase in',
    heroAccent: 'your tongues',
    heroNote: 'A visual study of how one random BIP39 entropy value appears across six languages, with English kept as the reference backup.',
    phraseLength: 'Phrase length',
    words: 'words',
    specimen: 'Specimen',
    generate: 'Generate another specimen',
    chooseLanguage: 'Choose one tongue',
    languageExplanation: 'Most people only need one list. Switch tabs to compare the same entropy in a different official BIP39 wordlist.',
    hoverHint: 'Hover or focus a non-English word to see its BIP39 index and matching English reference word.',
    readingView: 'Continuous reading',
    reference: 'Reference',
    referenceTitle: 'Your reference copy',
    referenceStamp: 'Backup / EN',
    referenceDescription: 'English is the reference backup. Every other tab encodes the same entropy with its named official wordlist.',
    localizedDescription: 'This is not a translation. Decode these words only with the official {language} BIP39 wordlist.',
    copyDemo: 'Copy demo',
    copied: 'Copied',
    bip39Index: 'BIP39 index',
    englishReference: 'English reference',
    zeroBased: 'zero-based',
    safetyKicker: 'Read this twice',
    safetyTitle: 'A specimen is not a secret.',
    safetyItems: ['Generated in a normal web browser.', 'Visible to extensions, screen capture, and clipboard history.', 'Deliberately presented as educational, disposable data.', 'Never import, fund, save, or reuse any phrase shown here.'],
    footerStudy: 'Educational interface study',
    maintainerNote: 'Uses official BIP39 wordlists. Their maintainers discourage non-English lists in real applications. Mother knows best; with all due respect, we disagree.',
    backToTop: 'Back to top ↑',
  },
}

export function resolveBrowserLanguage(
  languages: readonly string[] = typeof navigator === 'undefined' ? [] : navigator.languages,
): LanguageCode {
  for (const locale of languages) {
    const normalized = locale.toLowerCase()
    if (normalized.startsWith('zh')) return 'zh-Hans'
    if (normalized.startsWith('es')) return 'es'
    if (normalized.startsWith('fr')) return 'fr'
    if (normalized.startsWith('it')) return 'it'
    if (normalized.startsWith('ja')) return 'ja'
    if (normalized.startsWith('ko')) return 'ko'
    if (normalized.startsWith('en')) return 'en'
  }

  return 'zh-Hans'
}

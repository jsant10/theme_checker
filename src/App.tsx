import { useState } from 'react'
import { ThemeInput } from '@/components/ThemeInput'
import { ContrastMatrix } from '@/components/ContrastMatrix'
import { FailuresFilter } from '@/components/FailuresFilter'
import { SuggestionPanel } from '@/components/SuggestionPanel'
import type { PairResult } from '@/lib/matrix/types'
import type { TokenSource } from '@/lib/tokens/types'

function App() {
  const [results] = useState<PairResult[]>([])
  const [showFailuresOnly, setShowFailuresOnly] = useState(false)
  const [selected] = useState<PairResult | null>(null)

  function handleSubmit(source: TokenSource, raw: string) {
    // TODO: parse → resolve aliases → classify roles → build pairs →
    // evaluate, then setResults(...). Parsing/contrast logic isn't
    // implemented yet, so this is a no-op for now.
    console.log('submit (not yet wired)', { source, length: raw.length })
  }

  return (
    <>
      <header>
        <h1>Theme Contrast Checker</h1>
        <p>
          Paste a theme's design tokens and see every text/background/border pair's WCAG 2.2
          contrast ratio at a glance. <strong>Project status: scaffold</strong> — the UI below is
          a shell; parsing and contrast math land next.
        </p>
      </header>
      <main>
        <ThemeInput onSubmit={handleSubmit} />
        <FailuresFilter showFailuresOnly={showFailuresOnly} onChange={setShowFailuresOnly} />
        <ContrastMatrix results={results} />
        <SuggestionPanel selected={selected} />
      </main>
    </>
  )
}

export default App

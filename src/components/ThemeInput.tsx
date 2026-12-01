import { useState } from 'react'
import type { TokenSource } from '@/lib/tokens/types'

export interface ThemeInputProps {
  /** Called with the raw pasted/uploaded text and which parser to use. */
  onSubmit: (source: TokenSource, raw: string) => void
}

/**
 * Shell for the theme input panel: paste CSS custom properties or JSON,
 * or upload a file, then submit for parsing.
 *
 * TODO: add a CSS/JSON source toggle (currently hardcoded to 'css'), a
 * file upload control, call `parseCssCustomProperties` / `parseJsonTokens`
 * based on the chosen source, and surface parse errors inline instead of
 * just calling onSubmit blindly.
 */
export function ThemeInput({ onSubmit }: ThemeInputProps) {
  const [raw, setRaw] = useState('')
  const source: TokenSource = 'css'

  return (
    <section aria-label="Theme input">
      <h2>Paste your theme</h2>
      <p>Coming soon: paste CSS custom properties or a JSON token file.</p>
      <textarea
        value={raw}
        onChange={(event) => setRaw(event.target.value)}
        placeholder=":root { --color-text: #1b1b1b; ... }"
        rows={10}
        cols={60}
      />
      <div>
        <button type="button" onClick={() => onSubmit(source, raw)} disabled>
          Analyze (not yet implemented)
        </button>
      </div>
    </section>
  )
}

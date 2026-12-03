import { describe, it } from 'vitest'

// These don't need a real browser: build a small DOM with jsdom (available
// via the `jsdom` test environment already configured in vite.config.ts),
// and pass a fake `getStyle` function that returns canned
// `{ backgroundColor, ... }`-shaped objects per element instead of calling
// `window.getComputedStyle` for real. That's the point of `StyleReader`
// being an injected parameter.
describe('getEffectiveBackground', () => {
  it.todo('returns the element\'s own background-color when it is opaque')
  it.todo('climbs to the parent when the element\'s background is transparent')
  it.todo('composites a semi-transparent background over its own parent before continuing up')
  it.todo('falls back to white if every ancestor up to the root is transparent')
})

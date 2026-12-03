import { describe, it } from 'vitest'

describe('scanPage', () => {
  it.todo('finds a text subject for an element with a direct text node child')
  it.todo('does not treat an element with only element children (no direct text) as a text subject')
  it.todo('finds a ui-component subject for an element with a visible border')
  it.todo('skips elements with display: none')
  it.todo('skips elements with visibility: hidden')
  it.todo('skips elements with opacity: 0')
  it.todo('classifies large text (per isLargeText) as kind "large-text" instead of "text"')
  it.todo('uses getEffectiveBackground, not just the element\'s own background-color')
})

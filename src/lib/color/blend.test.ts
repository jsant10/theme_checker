import { describe, expect, it } from 'vitest'
import { blendOverBackground } from './blend'

describe('blendOverBackground', () => {
  it('returns the foreground unchanged when alpha is 1', () => {
    const fg = { r: 10, g: 20, b: 30, a: 1 }
    const bg = { r: 200, g: 200, b: 200, a: 1 }
    expect(blendOverBackground(fg, bg)).toEqual({ r: 10, g: 20, b: 30, a: 1 })
  })

  it('returns the background unchanged when foreground alpha is 0', () => {
    const fg = { r: 10, g: 20, b: 30, a: 0 }
    const bg = { r: 200, g: 100, b: 50, a: 1 }
    expect(blendOverBackground(fg, bg)).toEqual({ r: 200, g: 100, b: 50, a: 1 })
  })

  it('blends 50% alpha foreground halfway between fg and bg channels', () => {
    const fg = { r: 255, g: 0, b: 0, a: 0.5 }
    const bg = { r: 255, g: 255, b: 255, a: 1 }
    // no rounding in the current implementation, so the halfway point
    // between 0 and 255 comes out as the exact fractional midpoint
    expect(blendOverBackground(fg, bg)).toEqual({ r: 255, g: 127.5, b: 127.5, a: 1 })
  })

  it('always returns an opaque result (a === 1)', () => {
    const fg = { r: 1, g: 2, b: 3, a: 0.37 }
    const bg = { r: 0, g: 0, b: 0, a: 1 }
    expect(blendOverBackground(fg, bg).a).toBe(1)
  })
})

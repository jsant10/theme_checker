import { describe, expect, it } from 'vitest'
import { relativeLuminance } from './luminance'

describe('relativeLuminance', () => {
  it('returns 1 for white (#ffffff)', () => {
    expect(relativeLuminance({ r: 255, g: 255, b: 255, a: 1 })).toBeCloseTo(1, 10)
  })

  it('returns 0 for black (#000000)', () => {
    expect(relativeLuminance({ r: 0, g: 0, b: 0, a: 1 })).toBeCloseTo(0, 10)
  })

  it('matches the published WCAG example value for mid gray (#808080)', () => {
    expect(relativeLuminance({ r: 128, g: 128, b: 128, a: 1 })).toBeCloseTo(0.2159, 4)
  })

  it('is monotonic: lighter colors have higher luminance than darker ones', () => {
    const dark = relativeLuminance({ r: 20, g: 20, b: 20, a: 1 })
    const mid = relativeLuminance({ r: 128, g: 128, b: 128, a: 1 })
    const light = relativeLuminance({ r: 230, g: 230, b: 230, a: 1 })
    expect(dark).toBeLessThan(mid)
    expect(mid).toBeLessThan(light)
  })
})

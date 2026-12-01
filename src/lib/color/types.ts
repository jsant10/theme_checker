/**
 * An opaque or semi-transparent sRGB color, channels 0-255 for r/g/b and 0-1 for alpha.
 */
export interface RGBA {
  r: number
  g: number
  b: number
  /** 0 (fully transparent) to 1 (fully opaque) */
  a: number
}

/**
 * A color parsed from a raw CSS value (hex, rgb()/rgba(), hsl()/hsla()), alongside
 * the original string it came from (useful for error messages and debugging).
 */
export interface ParsedColor {
  rgba: RGBA
  raw: string
}

/** Hue/saturation/lightness representation used by the suggestion algorithm. */
export interface HSLA {
  /** 0-360 */
  h: number
  /** 0-1 */
  s: number
  /** 0-1 */
  l: number
  /** 0-1 */
  a: number
}

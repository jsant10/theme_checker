import type { RGBA } from './types'

/**
 * Flatten a (possibly semi-transparent) foreground color onto an opaque
 * background using standard alpha compositing, returning an opaque RGBA
 * (`a` will be 1) suitable for luminance/contrast math.
 *
 * Formula (per channel): `result = fg * fgAlpha + bg * (1 - fgAlpha)`
 *
 * Assumes `background` is itself opaque; if it isn't, resolve the
 * background's own stack first (token resolution's job, not this function's).
 */
export function blendOverBackground(_foreground: RGBA, _background: RGBA): RGBA {
  throw new Error('blendOverBackground: not implemented')
}

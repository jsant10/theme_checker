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
  const alpha = Math.max(0, Math.min(1, _foreground.a));
  if (alpha === 1) {
    return { r: _foreground.r, g: _foreground.g, b:_foreground.b, a: 1};
  }
  return{
    r: _foreground.r * alpha + _background.r * (1 - alpha),
    g: _foreground.g * alpha + _background.g * (1 - alpha),
    b: _foreground.b * alpha + _background.b * (1 - alpha),
    a: 1
  };
}

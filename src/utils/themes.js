// Accent colour themes. Each one is "colour + white": the colour drives buttons,
// highlights and the banner, white drives the surfaces. Actual values live in CSS
// (see [data-accent] blocks in App.css); the swatch colour here is only for previews.
export const ACCENTS = [
  { id: 'violet', color: '#6759d6', labelKey: 'accentViolet' },
  { id: 'black', color: '#17171c', labelKey: 'accentBlack' },
  { id: 'blue', color: '#2563eb', labelKey: 'accentBlue' },
  { id: 'red', color: '#dc2626', labelKey: 'accentRed' },
  { id: 'pink', color: '#db2777', labelKey: 'accentPink' },
]
export const DEFAULT_ACCENT = 'violet'
export function isValidAccent(id) { return ACCENTS.some((accent) => accent.id === id) }

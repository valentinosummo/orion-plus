export const FH = {
  // Backgrounds / surfaces
  ink:  '#0A0908',
  ink2: '#141311',
  ink3: '#1C1917',
  ink4: '#2A2622',
  ink5: '#3C3530',

  // Text
  paper:  '#EDE6D6',
  paper2: 'rgba(237, 230, 214, 0.70)',
  paper3: 'rgba(237, 230, 214, 0.50)',
  paper4: 'rgba(237, 230, 214, 0.35)',

  // Accent
  ember:    '#E89547',
  emberDim: 'rgba(232, 149, 71, 0.15)',

  // Utility
  placeholder: '#6B6558',

  // Typography
  display: "'Fraunces', Georgia, serif",
  ui:      "'Inter Tight', system-ui, sans-serif",
  mono:    "'JetBrains Mono', ui-monospace, monospace",
} as const

export type FHToken = keyof typeof FH

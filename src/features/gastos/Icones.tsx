const base = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const

export const IconeEditar = () => (
  <svg {...base}>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </svg>
)

export const IconeLixeira = () => (
  <svg {...base}>
    <path d="M3 6h18" />
    <path d="M8 6V4h8v2" />
    <path d="M19 6l-1 14H6L5 6" />
  </svg>
)

export const IconeAnterior = () => (
  <svg {...base}>
    <path d="m15 18-6-6 6-6" />
  </svg>
)

export const IconeProximo = () => (
  <svg {...base}>
    <path d="m9 18 6-6-6-6" />
  </svg>
)

export const IconeMais = () => (
  <svg {...base} width={22} height={22}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)

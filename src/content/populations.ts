import type { Population } from './types'

export const populations: Population[] = [
  {
    id: 'trans',
    label: 'Personas trans',
    rightIds: ['identidad-genero', 'inclusion-laboral-trans'],
  },
  {
    id: 'lesbianas_gays',
    label: 'Lesbianas y gays',
    rightIds: ['matrimonio', 'adopcion', 'patrimonio-familia'],
  },
  {
    id: 'gays_bisexuales',
    label: 'Gays y bisexuales',
    rightIds: ['prep'],
  },
  {
    id: 'no_binarios',
    label: 'Personas no binarias',
    rightIds: ['marcador-no-binario'],
  },
  {
    id: 'todas',
    label: 'Todas las personas LGBTIQ+',
    rightIds: ['antidiscriminacion'],
  },
]

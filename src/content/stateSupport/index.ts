import type { StateSupport } from '../types'
import { linea155Salvia } from './linea-155-salvia'
import { conpes4147 } from './conpes-4147'
import { sistemaNacionalLgbtiq } from './sistema-nacional-lgbtiq'

export const stateSupportItems: StateSupport[] = [
  linea155Salvia,
  conpes4147,
  sistemaNacionalLgbtiq,
]

export const stateSupport: Record<string, StateSupport> = {
  [linea155Salvia.id]: linea155Salvia,
  [conpes4147.id]: conpes4147,
  [sistemaNacionalLgbtiq.id]: sistemaNacionalLgbtiq,
}

export function getStateSupportById(id: string): StateSupport | undefined {
  return stateSupport[id]
}

export const rightToSupport: Record<string, string[]> = {
  antidiscriminacion: ['linea-155-salvia'],
  'identidad-genero': ['linea-155-salvia'],
  'marcador-no-binario': ['linea-155-salvia'],
  'inclusion-laboral-trans': ['conpes-4147'],
  prep: ['conpes-4147'],
  matrimonio: ['linea-155-salvia'],
  adopcion: ['linea-155-salvia'],
}

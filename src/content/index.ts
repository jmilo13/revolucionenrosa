import type { Right } from './types'
import { matrimonio } from './rights/matrimonio'
import { adopcion } from './rights/adopcion'
import { patrimonioFamilia } from './rights/patrimonio-familia'
import { prep } from './rights/prep'
import { identidadGenero } from './rights/identidad-genero'
import { marcadorNoBinario } from './rights/marcador-no-binario'
import { inclusionLaboralTrans } from './rights/inclusion-laboral-trans'
import { antidiscriminacion } from './rights/antidiscriminacion'

export const rights: Record<string, Right> = {
  [matrimonio.id]: matrimonio,
  [adopcion.id]: adopcion,
  [patrimonioFamilia.id]: patrimonioFamilia,
  [prep.id]: prep,
  [identidadGenero.id]: identidadGenero,
  [marcadorNoBinario.id]: marcadorNoBinario,
  [inclusionLaboralTrans.id]: inclusionLaboralTrans,
  [antidiscriminacion.id]: antidiscriminacion,
}

export function getRightById(id: string): Right | undefined {
  return rights[id]
}

export const TUTELA_GUIDE_URL = 'https://www.temblores.org/guia-accion-tutela'
export const ACCION_POPULAR_TRANS_URL =
  'https://jmilo13.github.io/accionpopulartrans/'

export const INSTAGRAM_URL = 'https://www.instagram.com/revolucion.en.rosa/'
export const YOUTUBE_URL =
  'https://www.youtube.com/@Revoluci%C3%B3nenRosa/videos'
export const FACEBOOK_URL =
  'https://www.facebook.com/profile.php?id=61569990916302'
export const X_URL = 'https://x.com/RevolucionenRos'

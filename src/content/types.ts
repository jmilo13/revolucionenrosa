export type PopulationId =
  | 'lesbianas_gays'
  | 'gays_bisexuales'
  | 'trans'
  | 'no_binarios'
  | 'todas'

export interface LegalOption {
  label: string
  action: string
  resourceUrl?: string
  resourceLabel?: string
}

export interface Right {
  id: string
  title: string
  teaser: string
  howObtained: string[]
  atRisk: string[]
  defendIntro: string
  legalOptions: LegalOption[]
}

export interface Population {
  id: PopulationId
  label: string
  rightIds: string[]
}

export interface StateSupport {
  id: string
  title: string
  teaser: string
  howObtained: string[]
  atRisk: string[]
  defendIntro: string
  legalOptions: LegalOption[]
}

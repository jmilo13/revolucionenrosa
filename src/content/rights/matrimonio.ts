import type { Right } from '../types'

export const matrimonio: Right = {
  id: 'matrimonio',
  title: 'Matrimonio igualitario',
  teaser:
    'Las parejas del mismo sexo pueden casarse ante notaría o juzgado civil, con los mismos derechos que cualquier matrimonio.',
  howObtained: [
    'Sentencia SU-214 de 2016: la Corte Constitucional reconoció el matrimonio entre parejas del mismo sexo como derecho fundamental.',
    'Años de litigios y activismo LGBTIQ+ abrieron el camino antes del fallo.',
    'Hoy el trámite es el mismo que para parejas heterosexuales: mayores de 18 años y consentimiento libre.',
  ],
  atRisk: [
    'Abelardo de la Espriella cuestiona las familias diversas en su discurso de campaña.',
    'Un recorte del 40% al Estado y ~700.000 despidos debilitan entidades que deben hacer cumplir la ley.',
    'Sin vigilancia, notarías pueden seguir negando matrimonios — algo que ya pasa hoy.',
  ],
  defendIntro:
    'Nadie defiende sus derechos solo. Organizarnos y visibilizar los casos es clave para que el matrimonio no quede solo en el papel.',
  legalOptions: [
    {
      label: 'Acción de tutela',
      action:
        'Si una notaría te niega el matrimonio, presenta tutela por violación al derecho a la igualdad. Es gratis y rápida.',
    },
    {
      label: 'Derecho de petición',
      action:
        'Solicita por escrito a la notaría o registraduría que explique por qué niegan el trámite. Dejan constancia oficial.',
    },
    {
      label: 'Denuncia',
      action:
        'Ante negativa reiterada, denuncia discriminación ante la Fiscalía 98 o la Personería de tu ciudad.',
    },
  ],
}

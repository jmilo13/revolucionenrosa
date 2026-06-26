import type { Right } from '../types'

export const adopcion: Right = {
  id: 'adopcion',
  title: 'Adopción en parejas del mismo sexo',
  teaser:
    'Las parejas LGB pueden adoptar juntas o por separado. La orientación sexual no puede ser motivo de exclusión.',
  howObtained: [
    'Sentencia C-683 de 2015: la Corte eliminó la prohibición de adopción por parejas del mismo sexo.',
    'La decisión protege el interés superior del niño, no prejuicios sobre quién forma una familia.',
    'Organizaciones LGBTIQ+ y familias diversas llevaron el caso hasta la Corte.',
  ],
  atRisk: [
    'De la Espriella y su fórmula han cuestionado públicamente la adopción homoparental.',
    'Recortes masivos al Estado pueden afectar al ICBF y procesos de adopción.',
    'El discurso anti-familias diversas alimenta barreras informales en entidades públicas.',
  ],
  defendIntro:
    'Cada familia que adopta y se hace visible protege este derecho para las que vienen. Sumarse al trabajo colectivo marca la diferencia.',
  legalOptions: [
    {
      label: 'Acción de tutela',
      action:
        'Si el ICBF o una entidad te excluye por orientación sexual, la tutela protege tu derecho y el del menor.',
    },
    {
      label: 'Derecho de petición',
      action:
        'Pide por escrito el estado de tu proceso y las razones de cualquier negativa. Obliga respuesta formal.',
    },
    {
      label: 'Denuncia ante Fiscalía 98',
      action:
        'Si hay discriminación directa en el proceso, la Fiscalía especializada LGBTIQ+ puede investigar.',
    },
  ],
}

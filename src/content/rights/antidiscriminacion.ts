import type { Right } from '../types'

export const antidiscriminacion: Right = {
  id: 'antidiscriminacion',
  title: 'Protección contra la discriminación',
  teaser:
    'Obstruir tus derechos por orientación sexual o identidad de género es delito. Tienes vías legales para denunciar.',
  howObtained: [
    'Ley 1482 de 2011: tipifica como delito impedir el ejercicio de derechos por discriminación.',
    'Fiscalía 98 (2022): unidad especializada para casos de violencia y discriminación LGBTIQ+.',
    'Décadas de movimiento LGBTIQ+, tutelas y activismo lograron estas herramientas.',
  ],
  atRisk: [
    'Sacar la "ideología de género" de colegios y meter oración normaliza el prejuicio desde niñez.',
    'Eliminar el Ministerio de Igualdad debilita el Decreto 1311/2025 (Sistema Nacional LGBTIQ+).',
    'Recortes masivos reducen entidades que atienden denuncias y acompañan víctimas.',
  ],
  defendIntro:
    'La discriminación silenciosa es la más peligrosa. Hablar, documentar y denunciar en comunidad rompe el aislamiento.',
  legalOptions: [
    {
      label: 'Denuncia en Fiscalía 98',
      action:
        'Presenta denuncia oral o escrita si sufres violencia o discriminación por ser LGBTIQ+.',
    },
    {
      label: 'Acción de tutela',
      action:
        'Para protección inmediata cuando te niegan un servicio, espacio o derecho por prejuicio.',
    },
    {
      label: 'Comparendo en Policía',
      action:
        'En espacios públicos, la Policía puede imponer comparendos por actos discriminatorios (Ley 1482).',
    },
  ],
}

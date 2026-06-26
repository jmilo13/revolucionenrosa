import type { StateSupport } from '../types'

export const sistemaNacionalLgbtiq: StateSupport = {
  id: 'sistema-nacional-lgbtiq',
  title: 'Sistema Nacional LGBTIQ+',
  teaser:
    'La forma en que el Estado se organizaba para coordinar políticas LGBTIQ+ entre ministerios.',
  howObtained: [
    'Creado en diciembre de 2025, gobierno de Gustavo Petro (Decreto 1311).',
    'Incluía mesas de trabajo, rutas de atención y un observatorio de datos.',
    'Lo lideraba el Ministerio de Igualdad — la única cartera pensada para la comunidad.',
  ],
  atRisk: [
    'El Ministerio de Igualdad cerró en junio 2026. Tiene que volver a existir, pero con Abelardo eso no va a pasar.',
    'Lo repartieron en Interior y Prosperidad Social sin plata nueva: mismo trabajo, menos recursos.',
    'Sin coordinación clara, pierdes datos, seguimiento y alguien dentro del Estado que empuje por ti.',
  ],
  defendIntro:
    'No necesitas amar al Estado. Necesitas que alguien dentro empuje cuando te discriminen — eso es lo que se pierde.',
  legalOptions: [
    {
      label: 'Trabajo colectivo',
      action:
        'Súmate a organizaciones que exigen que el Estado no se lave las manos de la comunidad LGBTIQ+.',
    },
    {
      label: 'Acción de tutela',
      action:
        'Si te niegan un servicio por prejuicio, la tutela sigue siendo tu herramienta directa.',
    },
    {
      label: 'Denuncia',
      action:
        'Fiscalía 98 atiende casos de violencia y discriminación contra personas LGBTIQ+.',
    },
  ],
}

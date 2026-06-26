import type { Right } from '../types'

export const prep: Right = {
  id: 'prep',
  title: 'Acceso a PrEP (prevención del VIH)',
  teaser:
    'La PrEP es un medicamento gratuito o de bajo costo por EPS para prevenir el VIH si estás en riesgo.',
  howObtained: [
    'Resolución 2292 de 2021: el Ministerio de Salud incluyó PrEP en el plan de beneficios del sistema.',
    'La Corte (T-760/2008) obliga a las EPS a entregar medicamentos sin demoras injustificadas.',
    'Activismo de salud y organizaciones comunitarias presionaron por años por su inclusión.',
  ],
  atRisk: [
    'Recortar el gasto público ~40% y despedir ~700.000 funcionarios afecta la salud pública y las EPS.',
    'Menos recursos = más demoras, negativas y barreras para acceder a medicamentos.',
    'El discurso anti-diversidad puede desincentivar a médicos de prescribir PrEP sin prejuicio.',
  ],
  defendIntro:
    'Exigir lo que ya es tu derecho no es pedir un favor. Organizarse en salud comunitaria fortalece el acceso para todos.',
  legalOptions: [
    {
      label: 'Derecho de petición a tu EPS',
      action:
        'Solicita por escrito la PrEP. Si estás en riesgo, la EPS debe responder y tramitar.',
    },
    {
      label: 'Queja ante Supersalud',
      action:
        'Si hay demora o negativa injustificada, presenta queja ante la Superintendencia Nacional de Salud.',
    },
    {
      label: 'Acción de tutela',
      action:
        'Cuando la EPS no entrega el medicamento, la tutela por derecho a la salud suele ser efectiva.',
    },
  ],
}

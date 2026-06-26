import type { Right } from '../types'

export const marcadorNoBinario: Right = {
  id: 'marcador-no-binario',
  title: 'Marcador no binario (NB) en documentos',
  teaser:
    'Si te identificas como no binarie, puedes registrar el marcador NB en tu registro civil y cédula.',
  howObtained: [
    'Sentencia T-033 de 2022: la Corte ordenó incluir el marcador "NB" en el sistema de identificación.',
    'Litigio de personas no binarias que exigieron reconocimiento más allá de M/F.',
    'La Registraduría debe expedir cédulas con marcador NB cuando se solicite.',
  ],
  atRisk: [
    'Discurso anti-género en educación refuerza la invisibilidad de personas no binarias.',
    'Recortes y despidos masivos ralentizan actualizaciones en sistemas de la Registraduría.',
    'Sin políticas públicas activas, los funcionarios pueden desconocer el trámite.',
  ],
  defendIntro:
    'Existir legalmente en tus documentos es un paso concreto. La visibilidad colectiva empuja a que el Estado cumpla.',
  legalOptions: [
    {
      label: 'Trámite notarial',
      action:
        'Solicita ante notaría la corrección del componente sexo al marcador NB con declaración juramentada.',
    },
    {
      label: 'Acción de tutela',
      action:
        'Si te niegan el marcador NB o exigen requisitos no previstos en la ley, interpone tutela.',
    },
    {
      label: 'Denuncia',
      action:
        'Ante negativas reiteradas, acude a la Fiscalía 98 por discriminación por identidad de género.',
    },
  ],
}

import type { Right } from '../types'

export const inclusionLaboralTrans: Right = {
  id: 'inclusion-laboral-trans',
  title: 'Protección laboral para personas trans',
  teaser:
    'No existe cupo nacional, pero sí protección contra discriminación laboral y políticas de inclusión en algunas ciudades.',
  howObtained: [
    'Ley 1482 de 2011 penaliza la discriminación laboral por identidad de género.',
    'Directiva 005 de 2021 (Bogotá): elimina barreras como libreta militar y exige nombre identitario.',
    'Circular MinTrabajo 075/2025 orienta a empleadores sobre inclusión de personas trans y no binarias.',
  ],
  atRisk: [
    'Despedir ~700.000 funcionarios públicos reduce empleos estatales donde había políticas de inclusión.',
    'Eliminar el Ministerio de Igualdad debilita programas de empleabilidad para personas trans.',
    'Recorte del 40% al gasto público afecta secretarías distritales que vinculan laboralmente.',
  ],
  defendIntro:
    'Conseguir y mantener un empleo digno es lucha diaria. Compartir experiencias laborales en red ayuda a detectar y denunciar discriminación.',
  legalOptions: [
    {
      label: 'Inspección de Trabajo',
      action:
        'Presenta queja por discriminación en contratación o acoso laboral. Pueden sancionar al empleador.',
    },
    {
      label: 'Acción de tutela',
      action:
        'Si te despiden o excluyen por ser trans, la tutela protege tu derecho al trabajo en condiciones dignas.',
    },
    {
      label: 'Denuncia ante Fiscalía 98',
      action:
        'Los actos de discriminación grave en el trabajo pueden ser investigados penalmente.',
    },
  ],
}

import type { Right } from '../types'

export const patrimonioFamilia: Right = {
  id: 'patrimonio-familia',
  title: 'Patrimonio de familia',
  teaser:
    'Las familias formadas por parejas del mismo sexo pueden proteger su vivienda con patrimonio de familia inembargable.',
  howObtained: [
    'Sentencia C-338 de 2024: la Corte extendió el patrimonio de familia a parejas del mismo sexo.',
    'Antes solo aplicaba a familias heterosexuales — era un vacío legal.',
    'Activismo jurídico y litigios estratégicos lograron esta ampliación.',
  ],
  atRisk: [
    'Reformas legales hostiles podrían intentar revertir avances recientes.',
    'Un gobierno que niega la legitimidad de familias diversas dificulta el acceso en la práctica.',
    'Menos funcionarios y recortes debilitan notarías y registros donde se tramita.',
  ],
  defendIntro:
    'Conocer y usar este derecho es parte de defenderlo. Compartir información en comunidad evita que quede en el olvido.',
  legalOptions: [
    {
      label: 'Trámite notarial',
      action:
        'Acude a una notaría con tu pareja y solicita la constitución de patrimonio de familia sobre la vivienda.',
    },
    {
      label: 'Acción de tutela',
      action:
        'Si te niegan el trámite por ser pareja del mismo sexo, interpone tutela invocando la sentencia C-338/2024.',
    },
    {
      label: 'Asesoría colectiva',
      action:
        'Busca apoyo en organizaciones LGBTIQ+ locales que acompañan trámites patrimoniales.',
    },
  ],
}

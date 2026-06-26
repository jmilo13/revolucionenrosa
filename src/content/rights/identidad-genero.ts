import type { Right } from '../types'

export const identidadGenero: Right = {
  id: 'identidad-genero',
  title: 'Cambio de nombre e identidad en documentos',
  teaser:
    'Puedes corregir tu nombre y el componente sexo en registro civil y cédula según tu identidad de género, sin cirugías ni certificados médicos abusivos.',
  howObtained: [
    'Sentencia C-114 de 2017 y SU-440: reconocen el cambio de nombre por identidad de género.',
    'Decreto 1277 de 2015 regula el trámite ante notaría con declaración juramentada.',
    'Años de tutelas y activismo trans abrieron este camino legal.',
  ],
  atRisk: [
    'Propuesta de sacar la "ideología de género" de colegios normaliza el odio y dificulta trámites.',
    'Recortes al Estado pueden reducir personal capacitado en notarías y registradurías.',
    'Sin el Ministerio de Igualdad, pierde fuerza el acompañamiento institucional a personas trans.',
  ],
  defendIntro:
    'Tu identidad en papeles es un derecho, no un privilegio. Acompañarse entre personas trans hace los trámites más llevables.',
  legalOptions: [
    {
      label: 'Trámite notarial',
      action:
        'Presenta declaración juramentada ante notaría para corregir nombre y componente sexo (M/F).',
    },
    {
      label: 'Acción de tutela',
      action:
        'Si te exigen cirugía, certificado médico o te niegan el trámite, la tutela es la herramienta directa.',
    },
    {
      label: 'Derecho de petición',
      action:
        'Solicita por escrito a la Registraduría la rectificación de tu cédula tras la escritura pública.',
    },
  ],
}

export interface GapLink {
  label: string
  url: string
}

export interface GapItem {
  id: string
  text: string
  links: GapLink[]
}

export const gapsSection = {
  title: '¿Qué falta o está en riesgo?',
  intro:
    'Lo que ganamos en la Corte nadie te lo quita con un tweet. Lo que sí se pierde es el apoyo del Estado.',
  items: [
    {
      id: 'politica-2018',
      text: 'Política de 2018 (gobierno Santos): prometida, casi nunca se cumplió.',
      links: [
        {
          label: 'Decreto 762 de 2018',
          url: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=93922',
        },
        {
          label: 'Políticas LGBTIQ+ (DNP)',
          url: 'https://www.dnp.gov.co/LaEntidad_/subdireccion-general-prospectiva-desarrollo-nacional/direccion-desarrollo-social/Paginas/politicas-publicas-poblacion-LGBTIQ.aspx',
        },
      ],
    },
    {
      id: 'conpes-4147',
      text: 'Plan nuevo de 2025 (CONPES): recién nace — la mayoría de acciones faltan por hacer.',
      links: [
        {
          label: 'CONPES 4147 (DNP)',
          url: 'https://www.dnp.gov.co/Prensa_/Noticias/Paginas/colombia-avanza-a-nueva-era-inclusion-justicia-aprobado-por-unanimidad-conpes-lgbtiq.aspx',
        },
        {
          label: 'Documento y seguimiento (DNP)',
          url: 'https://www.dnp.gov.co/LaEntidad_/subdireccion-general-prospectiva-desarrollo-nacional/direccion-desarrollo-social/Paginas/politicas-publicas-poblacion-LGBTIQ.aspx',
        },
      ],
    },
    {
      id: 'ministerio-igualdad',
      text: 'Ministerio de Igualdad: cerrado en junio 2026. Tiene que volver — era el brazo del Estado para la comunidad.',
      links: [
        {
          label: 'Sentencia C-161 de 2024 (Corte Constitucional)',
          url: 'https://www.corteconstitucional.gov.co/relatoria/2024/C-161-24.htm',
        },
      ],
    },
    {
      id: 'reparto-interior-dps',
      text: 'Reparto sin plata: Interior y Prosperidad Social heredaron la tarea sin dinero nuevo. Con Abelardo, ese apoyo puede perderse.',
      links: [
        {
          label: 'Decreto 1311 de 2025 (Sistema Nacional LGBTIQ+)',
          url: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=237568',
        },
      ],
    },
    {
      id: 'ley-integral-trans',
      text: 'Ley Integral Trans (PL 122/2024): en trámite — pasó comisión en Cámara (2025), falta plenaria y Senado. Aún no es ley; con Abelardo puede estancarse.',
      links: [
        {
          label: 'Trámite en Congreso Visible',
          url: 'https://congresovisible.uniandes.edu.co/proyectos-de-ley/ppor-la-cual-se-expide-la-ley-integral-de-identidad-de-genero-ley-sara-millerey-ley-integral-de-identidad-de-genero/13849',
        },
        {
          label: 'Cámara de Representantes',
          url: 'https://www.camara.gov.co/aprobada-en-primer-debate-la-ley-integral-trans/',
        },
      ],
    },
    {
      id: 'nada-que-curar',
      text: 'Prohibir prácticas de conversión (“Nada que curar”, PL 365/2024): se archivó en junio 2026 por tiempos. Colombia sigue sin ley que las prohíba — hay que volver a radicarla.',
      links: [
        {
          label: 'Trámite en Congreso Visible',
          url: 'https://congresovisible.uniandes.edu.co/proyectos-de-ley/ppor-medio-de-la-cual-se-dictan-normas-para-prevenir-y-sancionar-las-practicas-de-conversion-se-promueve-la-no-discriminacion-en-el-territorio-nacional-y-se-dictan-otras-disposiciones-prohibe-las-practicas-de-conversion/14217',
        },
        {
          label: 'Cámara de Representantes',
          url: 'https://www.camara.gov.co/sancion-a-las-practicas-de-convercion-640/',
        },
      ],
    },
  ] satisfies GapItem[],
  closing:
    'Tus derechos en la ley no te protegen solos. Alguien tiene que hacerlos cumplir — y eso cuesta plata y gente.',
}

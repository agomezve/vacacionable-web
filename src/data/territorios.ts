// Ruta: src/data/territorios.ts
// Comunidades autónomas (con el nombre exacto de su columna en la tabla del BOE), sus capitales de
// provincia y las fiestas insulares de Canarias (nota 1 de la resolución del BOE).

export interface Capital {
  slug: string;
  nombre: string;
  provincia: string;
  /** Solo Canarias: isla cuya fiesta insular se aplica. */
  isla?: string;
}

export interface Comunidad {
  slug: string;
  nombre: string;
  /** Nombre corto para tablas. */
  corto: string;
  /** Columna de la tabla del BOE. 2026 y 2027 escriben Madrid distinto. */
  boe: string[];
  capitales: Capital[];
}

const c = (slug: string, nombre: string, provincia = nombre, isla?: string): Capital => ({ slug, nombre, provincia, isla });

export const COMUNIDADES: Comunidad[] = [
  {
    slug: 'andalucia', nombre: 'Andalucía', corto: 'Andalucía', boe: ['Andalucía'],
    capitales: [c('almeria', 'Almería'), c('cadiz', 'Cádiz'), c('cordoba', 'Córdoba'), c('granada', 'Granada'), c('huelva', 'Huelva'), c('jaen', 'Jaén'), c('malaga', 'Málaga'), c('sevilla', 'Sevilla')],
  },
  { slug: 'aragon', nombre: 'Aragón', corto: 'Aragón', boe: ['Aragón'], capitales: [c('huesca', 'Huesca'), c('teruel', 'Teruel'), c('zaragoza', 'Zaragoza')] },
  { slug: 'asturias', nombre: 'Principado de Asturias', corto: 'Asturias', boe: ['Asturias'], capitales: [c('oviedo', 'Oviedo', 'Asturias')] },
  { slug: 'baleares', nombre: 'Illes Balears', corto: 'Baleares', boe: ['Illes Balears'], capitales: [c('palma', 'Palma', 'Illes Balears')] },
  {
    slug: 'canarias', nombre: 'Canarias', corto: 'Canarias', boe: ['Canarias'],
    capitales: [c('las-palmas-de-gran-canaria', 'Las Palmas de Gran Canaria', 'Las Palmas', 'Gran Canaria'), c('santa-cruz-de-tenerife', 'Santa Cruz de Tenerife', 'Santa Cruz de Tenerife', 'Tenerife')],
  },
  { slug: 'cantabria', nombre: 'Cantabria', corto: 'Cantabria', boe: ['Cantabria'], capitales: [c('santander', 'Santander', 'Cantabria')] },
  {
    slug: 'castilla-la-mancha', nombre: 'Castilla-La Mancha', corto: 'C.-La Mancha', boe: ['Castilla-La Mancha'],
    capitales: [c('albacete', 'Albacete'), c('ciudad-real', 'Ciudad Real'), c('cuenca', 'Cuenca'), c('guadalajara', 'Guadalajara'), c('toledo', 'Toledo')],
  },
  {
    slug: 'castilla-y-leon', nombre: 'Castilla y León', corto: 'C. y León', boe: ['Castilla y León'],
    capitales: [c('avila', 'Ávila'), c('burgos', 'Burgos'), c('leon', 'León'), c('palencia', 'Palencia'), c('salamanca', 'Salamanca'), c('segovia', 'Segovia'), c('soria', 'Soria'), c('valladolid', 'Valladolid'), c('zamora', 'Zamora')],
  },
  { slug: 'cataluna', nombre: 'Cataluña', corto: 'Cataluña', boe: ['Cataluña'], capitales: [c('barcelona', 'Barcelona'), c('girona', 'Girona'), c('lleida', 'Lleida'), c('tarragona', 'Tarragona')] },
  { slug: 'extremadura', nombre: 'Extremadura', corto: 'Extremadura', boe: ['Extremadura'], capitales: [c('badajoz', 'Badajoz'), c('caceres', 'Cáceres')] },
  { slug: 'galicia', nombre: 'Galicia', corto: 'Galicia', boe: ['Galicia'], capitales: [c('a-coruna', 'A Coruña'), c('lugo', 'Lugo'), c('ourense', 'Ourense'), c('pontevedra', 'Pontevedra')] },
  { slug: 'madrid', nombre: 'Comunidad de Madrid', corto: 'Madrid', boe: ['Com. de Madrid', 'Com. Madrid'], capitales: [c('madrid-capital', 'Madrid', 'Madrid')] },
  { slug: 'murcia', nombre: 'Región de Murcia', corto: 'Murcia', boe: ['Región Murcia'], capitales: [c('murcia-capital', 'Murcia', 'Murcia')] },
  { slug: 'navarra', nombre: 'Comunidad Foral de Navarra', corto: 'Navarra', boe: ['C. Foral Navarra'], capitales: [c('pamplona', 'Pamplona', 'Navarra')] },
  {
    slug: 'pais-vasco', nombre: 'País Vasco', corto: 'País Vasco', boe: ['País Vasco'],
    capitales: [c('vitoria-gasteiz', 'Vitoria-Gasteiz', 'Álava'), c('bilbao', 'Bilbao', 'Bizkaia'), c('donostia-san-sebastian', 'Donostia / San Sebastián', 'Gipuzkoa')],
  },
  { slug: 'la-rioja', nombre: 'La Rioja', corto: 'La Rioja', boe: ['La Rioja'], capitales: [c('logrono', 'Logroño', 'La Rioja')] },
  {
    slug: 'comunitat-valenciana', nombre: 'Comunitat Valenciana', corto: 'C. Valenciana', boe: ['Comunitat Valenciana'],
    capitales: [c('alicante', 'Alicante'), c('castellon-de-la-plana', 'Castellón de la Plana', 'Castellón'), c('valencia-capital', 'Valencia', 'Valencia')],
  },
  { slug: 'ceuta', nombre: 'Ciudad de Ceuta', corto: 'Ceuta', boe: ['Ciudad de Ceuta'], capitales: [c('ceuta-ciudad', 'Ceuta', 'Ceuta')] },
  { slug: 'melilla', nombre: 'Ciudad de Melilla', corto: 'Melilla', boe: ['Ciudad de Melilla'], capitales: [c('melilla-ciudad', 'Melilla', 'Melilla')] },
];

/** Fiestas insulares de Canarias, copiadas de la nota 1 de cada resolución del BOE. */
export const ISLAS_CANARIAS: Record<number, { isla: string; fecha: string; nombre: string }[]> = {
  2026: [
    { isla: 'El Hierro', fecha: '2026-09-24', nombre: 'Nuestra Señora de los Reyes' },
    { isla: 'Fuerteventura', fecha: '2026-09-18', nombre: 'Nuestra Señora de la Peña' },
    { isla: 'Gran Canaria', fecha: '2026-09-08', nombre: 'Nuestra Señora del Pino' },
    { isla: 'La Gomera', fecha: '2026-10-05', nombre: 'Nuestra Señora de Guadalupe' },
    { isla: 'La Palma', fecha: '2026-08-05', nombre: 'Nuestra Señora de Las Nieves' },
    { isla: 'Lanzarote y La Graciosa', fecha: '2026-09-15', nombre: 'Nuestra Señora de los Volcanes' },
    { isla: 'Tenerife', fecha: '2026-02-02', nombre: 'Virgen de la Candelaria' },
  ],
  2027: [
    { isla: 'El Hierro', fecha: '2027-09-24', nombre: 'Nuestra Señora de los Reyes' },
    { isla: 'Fuerteventura', fecha: '2027-09-17', nombre: 'Nuestra Señora de la Peña' },
    { isla: 'Gran Canaria', fecha: '2027-09-08', nombre: 'Nuestra Señora del Pino' },
    { isla: 'La Gomera', fecha: '2027-10-04', nombre: 'Nuestra Señora de Guadalupe' },
    { isla: 'La Palma', fecha: '2027-08-05', nombre: 'Nuestra Señora de Las Nieves' },
    { isla: 'Lanzarote y La Graciosa', fecha: '2027-09-15', nombre: 'Nuestra Señora de los Volcanes' },
    { isla: 'Tenerife', fecha: '2027-02-02', nombre: 'Virgen de la Candelaria' },
  ],
};

export type EstadoLocal = 'boletin' | 'pleno';

export interface FestivosLocales {
  municipio: string;
  slug: string;
  comunidad: string;
  /** Si es capital de provincia, su slug en COMUNIDADES[].capitales. */
  capital?: string;
  anio: number;
  estado: EstadoLocal;
  dias: { fecha: string; nombre: string }[];
  fuente: { texto: string; url: string };
  /** Ciudad que no es capital pero tiene ficha propia en /calendario-laboral-2027/{comunidad}/{slug}. */
  ficha?: { provincia: string; isla?: string };
}

/**
 * Festivos locales de 2027 que ya están aprobados. Solo se añaden con fuente.
 * 'pleno': aprobados por el pleno del ayuntamiento y pendientes de publicarse en el boletín oficial.
 * 'boletin': ya publicados en el boletín oficial de la comunidad o de la provincia.
 * Si un municipio no está aquí, la web dice que aún no tenemos sus festivos locales.
 */
export const LOCALES: FestivosLocales[] = [
  {
    municipio: 'Almería', slug: 'almeria', comunidad: 'andalucia', capital: 'almeria', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-06-24', nombre: 'Fiesta local' }, { fecha: '2027-08-28', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Cádiz', slug: 'cadiz', comunidad: 'andalucia', capital: 'cadiz', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-02-08', nombre: 'Fiesta local' }, { fecha: '2027-10-07', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Córdoba', slug: 'cordoba', comunidad: 'andalucia', capital: 'cordoba', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-09-08', nombre: 'Fiesta local' }, { fecha: '2027-10-25', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Granada', slug: 'granada', comunidad: 'andalucia', capital: 'granada', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-05-03', nombre: 'Día de la Cruz' }, { fecha: '2027-05-27', nombre: 'Corpus Christi' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Huelva', slug: 'huelva', comunidad: 'andalucia', capital: 'huelva', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-08-03', nombre: 'Fiesta local' }, { fecha: '2027-09-08', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Jaén', slug: 'jaen', comunidad: 'andalucia', capital: 'jaen', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-06-11', nombre: 'Fiesta local' }, { fecha: '2027-10-18', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Madrid', slug: 'madrid-capital', comunidad: 'madrid', capital: 'madrid-capital', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-05-15', nombre: 'San Isidro' }, { fecha: '2027-11-09', nombre: 'Virgen de la Almudena' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'Valencia', slug: 'valencia-capital', comunidad: 'comunitat-valenciana', capital: 'valencia-capital', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-01-22', nombre: 'San Vicente Mártir' }, { fecha: '2027-04-05', nombre: 'San Vicente Ferrer' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Castellón de la Plana', slug: 'castellon-de-la-plana', comunidad: 'comunitat-valenciana', capital: 'castellon-de-la-plana', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-03-01', nombre: 'Lunes de la Magdalena' }, { fecha: '2027-06-29', nombre: 'San Pedro' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Murcia', slug: 'murcia-capital', comunidad: 'murcia', capital: 'murcia-capital', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-03-30', nombre: 'Bando de la Huerta' }, { fecha: '2027-09-14', nombre: 'Feria de Septiembre' }],
    fuente: { texto: 'BORM n.º 171, 27-jul-2026: Resolución de la Dirección General de Trabajo con el calendario de fiestas laborales de 2027', url: 'https://www.borm.es/services/anuncio/844400/pdf' },
  },
  {
    municipio: 'Las Palmas de Gran Canaria', slug: 'las-palmas-de-gran-canaria', comunidad: 'canarias', capital: 'las-palmas-de-gran-canaria', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-02-09', nombre: 'Martes de Carnaval' }, { fecha: '2027-06-24', nombre: 'Fundación de la ciudad' }],
    fuente: { texto: 'BOC n.º 168, 21-ago-2026: Orden de 7 de agosto de 2026, fiestas locales de cada municipio de Canarias para 2027', url: 'https://sede.gobiernodecanarias.org/boc/boc-a-2026-168-3035.pdf' },
  },
  {
    municipio: 'Santa Cruz de Tenerife', slug: 'santa-cruz-de-tenerife', comunidad: 'canarias', capital: 'santa-cruz-de-tenerife', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-02-23', nombre: 'Martes de Carnaval' }, { fecha: '2027-05-03', nombre: 'Día de la Cruz' }],
    fuente: { texto: 'BOC n.º 168, 21-ago-2026: Orden de 7 de agosto de 2026, fiestas locales de cada municipio de Canarias para 2027', url: 'https://sede.gobiernodecanarias.org/boc/boc-a-2026-168-3035.pdf' },
  },
  {
    municipio: 'A Coruña', slug: 'a-coruna', comunidad: 'galicia', capital: 'a-coruna', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-02-09', nombre: 'Martes de Carnaval' }, { fecha: '2027-06-24', nombre: 'San Juan' }],
    fuente: { texto: 'DOG, 26-oct-2026: Resolución de 15 de octubre de 2026 con las fiestas locales de 2027 en Galicia', url: 'https://www.xunta.gal/dog/Publicados/2026/20261026/AnuncioG0767-161026-0001_es.html' },
  },
  {
    municipio: 'Lugo', slug: 'lugo', comunidad: 'galicia', capital: 'lugo', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-02-09', nombre: 'Martes de Carnaval' }, { fecha: '2027-10-05', nombre: 'San Froilán' }],
    fuente: { texto: 'DOG, 26-oct-2026: Resolución de 15 de octubre de 2026 con las fiestas locales de 2027 en Galicia', url: 'https://www.xunta.gal/dog/Publicados/2026/20261026/AnuncioG0767-161026-0001_es.html' },
  },
  {
    municipio: 'Ourense', slug: 'ourense', comunidad: 'galicia', capital: 'ourense', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-02-09', nombre: 'Martes de Carnaval' }, { fecha: '2027-11-11', nombre: 'San Martín' }],
    fuente: { texto: 'DOG, 26-oct-2026: Resolución de 15 de octubre de 2026 con las fiestas locales de 2027 en Galicia', url: 'https://www.xunta.gal/dog/Publicados/2026/20261026/AnuncioG0767-161026-0001_es.html' },
  },
  {
    municipio: 'Pontevedra', slug: 'pontevedra', comunidad: 'galicia', capital: 'pontevedra', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-02-10', nombre: 'Miércoles de Ceniza' }, { fecha: '2027-03-29', nombre: 'San Cibrán' }],
    fuente: { texto: 'DOG, 26-oct-2026: Resolución de 15 de octubre de 2026 con las fiestas locales de 2027 en Galicia', url: 'https://www.xunta.gal/dog/Publicados/2026/20261026/AnuncioG0767-161026-0001_es.html' },
  },
  {
    municipio: 'Badajoz', slug: 'badajoz', comunidad: 'extremadura', capital: 'badajoz', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-02-09', nombre: 'Fiesta local' }, { fecha: '2027-06-24', nombre: 'Fiesta local' }],
    fuente: { texto: 'DOE, 27-oct-2026: fiestas locales de 2027 en Extremadura', url: 'https://doe.juntaex.es/pdfs/doe/2026/2070o/26062650.pdf' },
  },
  {
    municipio: 'Cáceres', slug: 'caceres', comunidad: 'extremadura', capital: 'caceres', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-04-23', nombre: 'Fiesta local' }, { fecha: '2027-05-28', nombre: 'Fiesta local' }],
    fuente: { texto: 'DOE, 27-oct-2026: fiestas locales de 2027 en Extremadura', url: 'https://doe.juntaex.es/pdfs/doe/2026/2070o/26062650.pdf' },
  },
  {
    municipio: 'León', slug: 'leon', comunidad: 'castilla-y-leon', capital: 'leon', anio: 2027, estado: 'pleno',
    dias: [{ fecha: '2027-06-24', nombre: 'San Juan' }, { fecha: '2027-10-05', nombre: 'San Froilán' }],
    fuente: { texto: 'Diario de León, 29-may-2026: el Pleno aprueba San Juan y San Froilán como fiestas locales de 2027', url: 'https://www.diariodeleon.es/leon/260529/2086548/leon-sumara-puentes-calendario-festivo-2027.html' },
  },
  {
    municipio: 'Burgos', slug: 'burgos', comunidad: 'castilla-y-leon', capital: 'burgos', anio: 2027, estado: 'pleno',
    dias: [{ fecha: '2027-06-04', nombre: 'Curpillos' }, { fecha: '2027-06-29', nombre: 'San Pedro y San Pablo' }],
    fuente: { texto: 'El Correo de Burgos, 10-sep-2026: la Junta de Gobierno aprueba los festivos locales de 2027', url: 'https://www.elcorreodeburgos.com/burgos/260910/245529/curpillos-2027-fecha-4-junio-festivo-san-pedro-cae-martes.html' },
  },
  {
    municipio: 'Valladolid', slug: 'valladolid', comunidad: 'castilla-y-leon', capital: 'valladolid', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-05-13', nombre: 'San Pedro Regalado' }, { fecha: '2027-09-08', nombre: 'Virgen de San Lorenzo' }],
    fuente: { texto: 'BOP de Valladolid, 23-oct-2026: Resolución de la Oficina Territorial de Trabajo con las fiestas locales de 2027', url: 'https://bop.sede.diputaciondevalladolid.es/boletines/2026/octubre/23/BOPVA-A-2026-03085.pdf' },
  },
  {
    municipio: 'Salamanca', slug: 'salamanca', comunidad: 'castilla-y-leon', capital: 'salamanca', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-06-12', nombre: 'San Juan de Sahagún' }, { fecha: '2027-09-08', nombre: 'Virgen de la Vega' }],
    fuente: { texto: 'BOP de Salamanca n.º 129, 8-jul-2026: fiestas locales de 2027 (Oficina Territorial de Trabajo)', url: 'https://sede.diputaciondesalamanca.gob.es/documentacion/bop/2026/20260708/BOP-SA-20260708-001.pdf' },
  },
  {
    municipio: 'Sevilla', slug: 'sevilla', comunidad: 'andalucia', capital: 'sevilla', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-04-14', nombre: 'Feria de Abril' }, { fecha: '2027-05-27', nombre: 'Corpus Christi' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Málaga', slug: 'malaga', comunidad: 'andalucia', capital: 'malaga', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-08-19', nombre: 'Incorporación de Málaga a la Corona de Castilla' }, { fecha: '2027-09-08', nombre: 'Virgen de la Victoria' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Alicante', slug: 'alicante', comunidad: 'comunitat-valenciana', capital: 'alicante', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-04-08', nombre: 'Santa Faz' }, { fecha: '2027-06-24', nombre: 'San Juan' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Leganés', slug: 'leganes', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-08-14', nombre: 'Fiesta local' }, { fecha: '2027-10-11', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'San Sebastián de los Reyes', slug: 'san-sebastian-de-los-reyes', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-01-20', nombre: 'Fiesta local' }, { fecha: '2027-08-28', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'Alcoy', slug: 'alcoy', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Alicante' },
    dias: [{ fecha: '2027-04-24', nombre: 'Moros y Cristianos' }, { fecha: '2027-04-26', nombre: 'Moros y Cristianos' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Alcázar de San Juan', slug: 'alcazar-de-san-juan', comunidad: 'castilla-la-mancha', anio: 2027, estado: 'pleno',
    dias: [{ fecha: '2027-05-15', nombre: 'San Isidro' }, { fecha: '2027-09-08', nombre: 'Fiesta local' }],
    fuente: { texto: 'El Semanal de La Mancha: el Pleno de Alcázar aprueba las fiestas locales de 2027', url: 'https://www.elsemanaldelamancha.com/articulo/alcazar-de-san-juan/pleno-alcazar-aprueba-fiestas-locales-2027-rechazo-equo-iu/20260728194428252978.html' },
  },
  {
    municipio: 'Cariñena', slug: 'carinena', comunidad: 'aragon', anio: 2027, estado: 'pleno',
    dias: [{ fecha: '2027-01-29', nombre: 'San Valero' }, { fecha: '2027-09-14', nombre: 'Santo Cristo de Santiago' }],
    fuente: { texto: 'Ayuntamiento de Cariñena: aprobadas las fiestas locales de 2027', url: 'https://carinena.es/festivos-locales-2027/' },
  },
  {
    municipio: 'Oviedo', slug: 'oviedo', comunidad: 'asturias', capital: 'oviedo', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-05-18', nombre: 'Martes de Campo' }, { fecha: '2027-09-21', nombre: 'San Mateo' }],
    fuente: { texto: 'BOPA, 10-jun-2026: calendario de fiestas locales de 2027 en Asturias (cód. 2026-04656)', url: 'https://www.asturias.es/bopa/2026/06/10/2026-04656.pdf' },
  },
  {
    municipio: 'Palma', slug: 'palma', comunidad: 'baleares', capital: 'palma', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-01-20', nombre: 'San Sebastián' }, { fecha: '2027-06-24', nombre: 'San Juan' }],
    fuente: { texto: 'BOIB n.º 83, 2-jul-2026: acuerdo del Pleno de Palma de 25-jun-2026 sobre las fiestas locales de 2027', url: 'https://www.caib.es/eboibfront/pdf/es/2026/83/1223136' },
  },
  {
    municipio: 'Bilbao', slug: 'bilbao', comunidad: 'pais-vasco', capital: 'bilbao', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-07-31', nombre: 'San Ignacio de Loyola (todo Bizkaia)' }, { fecha: '2027-08-27', nombre: 'Viernes de la Semana Grande' }],
    fuente: { texto: 'BOB n.º 181, 22-sep-2026: Resolución de 12 de septiembre de 2026, fiestas locales de Bizkaia para 2027', url: 'https://www.bizkaia.eus/lehendakaritza/Bao_bob/2026/09/22/III-145_cas.pdf' },
  },
  {
    municipio: 'Vitoria-Gasteiz', slug: 'vitoria-gasteiz', comunidad: 'pais-vasco', capital: 'vitoria-gasteiz', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-04-28', nombre: 'San Prudencio (todo Álava)' }, { fecha: '2027-08-05', nombre: 'Virgen Blanca' }],
    fuente: { texto: 'BOTHA n.º 116, 9-oct-2026: fiestas locales de Álava para 2027', url: 'https://www.araba.eus/botha/Boletines/2026/116/2026_116_02851_C.pdf' },
  },
  {
    municipio: 'Donostia / San Sebastián', slug: 'donostia-san-sebastian', comunidad: 'pais-vasco', capital: 'donostia-san-sebastian', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-01-20', nombre: 'San Sebastián' }, { fecha: '2027-07-31', nombre: 'San Ignacio de Loyola (todo Gipuzkoa)' }],
    fuente: { texto: 'BOG, 1-oct-2026: calendario de fiestas locales de Gipuzkoa para 2027', url: 'https://egoitza.gipuzkoa.eus/gao-bog/castell/bog/2026/10/01/c2606250.pdf' },
  },
  {
    municipio: 'Zamora', slug: 'zamora', comunidad: 'castilla-y-leon', capital: 'zamora', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-05-17', nombre: 'La Hiniesta' }, { fecha: '2027-06-29', nombre: 'San Pedro' }],
    fuente: { texto: 'BOP de Zamora n.º 88, 31-jul-2026: fiestas locales de 2027 de Zamora capital y provincia', url: 'https://www.diputaciondezamora.es/opencms/export/sites/dipu-zamora/servicios/BOP/.Archivos/documentos/BOP/anuncios/2026/88/202601897.pdf' },
  },
  {
    municipio: 'Ávila', slug: 'avila', comunidad: 'castilla-y-leon', capital: 'avila', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-05-03', nombre: 'San Segundo' }, { fecha: '2027-10-15', nombre: 'Santa Teresa de Jesús' }],
    fuente: { texto: 'BOP de Ávila n.º 129, 8-jul-2026: fiestas locales de 2027 en la provincia', url: 'https://www.diputacionavila.es/bops/2026/08-07-2026/08-07-2026_144826.pdf' },
  },
  {
    municipio: 'Palencia', slug: 'palencia', comunidad: 'castilla-y-leon', capital: 'palencia', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-02-02', nombre: 'Fiesta local' }, { fecha: '2027-09-02', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOP de Palencia n.º 83, 13-jul-2026: fiestas locales de 2027 en la provincia', url: 'https://www.diputaciondepalencia.es/system/files/bop/2026/20260713-bop-83-Ordinario.pdf' },
  },
  {
    municipio: 'Segovia', slug: 'segovia', comunidad: 'castilla-y-leon', capital: 'segovia', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-06-29', nombre: 'San Pedro' }, { fecha: '2027-10-25', nombre: 'San Frutos' }],
    fuente: { texto: 'BOP de Segovia n.º 80, 6-jul-2026: fiestas locales de la provincia para 2027 (copia de la Junta de Castilla y León)', url: 'https://trabajoyprevencion.jcyl.es/web/jcyl/binarios/629/351/BOP%20Fiestas%20locales.pdf?blobheader=application%2Fpdf%3Bcharset%3DUTF-8&blobnocache=true' },
  },
  {
    municipio: 'Soria', slug: 'soria', comunidad: 'castilla-y-leon', capital: 'soria', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-06-24', nombre: 'Fiesta local' }, { fecha: '2027-10-02', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOP de Soria n.º 81, 15-jul-2026: fiestas laborales de 2027 en la provincia', url: 'http://bop.dipsoria.es/index.php/mod.documentos/mem.descargar/fichero.documentos_1390_b8116e16%232E%23pdf' },
  },
  {
    municipio: 'Albacete', slug: 'albacete', comunidad: 'castilla-la-mancha', capital: 'albacete', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-06-24', nombre: 'Fiesta local' }, { fecha: '2027-09-08', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOP de Albacete n.º 137, 25-nov-2026: fiestas locales de 2027 en la provincia', url: 'https://bop.dipualba.es/servicesajax/descargararchivopaginaBOP/300008' },
  },
  {
    municipio: 'Cuenca', slug: 'cuenca', comunidad: 'castilla-la-mancha', capital: 'cuenca', anio: 2027, estado: 'pleno',
    dias: [{ fecha: '2027-06-01', nombre: 'Virgen de la Luz' }, { fecha: '2027-09-21', nombre: 'San Mateo' }],
    fuente: { texto: 'Ayuntamiento de Cuenca, 26-oct-2026: el Pleno aprueba los festivos locales de 2027', url: 'https://ayuntamiento.cuenca.es/default.aspx?tabid=26140&rowid=3362597%2C61488' },
  },
  {
    municipio: 'Ciudad Real', slug: 'ciudad-real', comunidad: 'castilla-la-mancha', capital: 'ciudad-real', anio: 2027, estado: 'pleno',
    dias: [{ fecha: '2027-05-17', nombre: 'Romería de Santa María de Alarcos' }, { fecha: '2027-07-31', nombre: 'Día de la Pandorga' }],
    fuente: { texto: 'Ayuntamiento de Ciudad Real, 29-jul-2026: el Pleno de julio aprueba las fiestas locales de 2027', url: 'https://www.ciudadreal.es/noticias/gobierno/25272-el-pleno-reclamara-nuevamente-a-la-junta-mantener-la-uvi-movil-del-hgucr-y-una-segunda-unidad-adicional-para-ciudad-real.html' },
  },
  {
    municipio: 'Guadalajara', slug: 'guadalajara', comunidad: 'castilla-la-mancha', capital: 'guadalajara', anio: 2027, estado: 'pleno',
    dias: [{ fecha: '2027-09-08', nombre: 'Virgen de la Antigua' }, { fecha: '2027-09-17', nombre: 'Ferias y Fiestas' }],
    fuente: { texto: 'Ayuntamiento de Guadalajara, 30-oct-2026: el Pleno fija los festivos locales de 2027', url: 'https://www.guadalajara.es/el-pleno-municipal-se-inicia-con-un-minuto-de-silencio-por-las-victimas-de-urda-y-aprueba-dos-nuevos-planes-de-emergencia.html' },
  },
  {
    municipio: 'Toledo', slug: 'toledo', comunidad: 'castilla-la-mancha', capital: 'toledo', anio: 2027, estado: 'pleno',
    dias: [{ fecha: '2027-03-19', nombre: 'San José' }, { fecha: '2027-03-29', nombre: 'Lunes de Pascua' }],
    fuente: { texto: 'Ayuntamiento de Toledo, 15-jul-2026: la Junta de Gobierno Local fija las fiestas locales de 2027', url: 'https://www.toledo.es/el-ayuntamiento-saca-a-licitacion-la-reparacion-de-pavimentos-de-calles-en-diferentes-puntos-de-la-ciudad/' },
  },
  {
    municipio: 'Santander', slug: 'santander', comunidad: 'cantabria', capital: 'santander', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-05-17', nombre: 'Virgen del Mar' }, { fecha: '2027-08-30', nombre: 'Santos Mártires Emeterio y Celedonio' }],
    fuente: { texto: 'BOC, 20-nov-2026: calendario de fiestas laborales de 2027 en Cantabria (comunicado del Gobierno de Cantabria)', url: 'https://www.cantabria.es/web/comunicados/w/el-gobierno-publica-el-calendario-de-fiestas-laborales-para-el-a%C3%B1o-2027' },
  },
  {
    municipio: 'Melilla', slug: 'melilla-ciudad', comunidad: 'melilla', capital: 'melilla-ciudad', anio: 2027, estado: 'pleno',
    dias: [{ fecha: '2027-09-08', nombre: 'Virgen de la Victoria' }, { fecha: '2027-09-17', nombre: 'Día de Melilla' }],
    fuente: { texto: 'Ciudad Autónoma de Melilla: el Consejo de Gobierno del 24-sep-2026 aprueba las fiestas locales de 2027', url: 'https://www.melilla.es/melillaportal/contenedor.jsp?seccion=s_fact_d4_v1.jsp&contenido=46179&nivel=1400&tipo=2&anuncio=1' },
  },
  {
    municipio: 'Logroño', slug: 'logrono', comunidad: 'la-rioja', capital: 'logrono', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-06-11', nombre: 'San Bernabé' }, { fecha: '2027-09-21', nombre: 'San Mateo' }],
    fuente: { texto: 'BOR n.º 160, 21-ago-2026: Calendario laboral de fiestas locales 2027 (Dirección General de Trabajo y Salud Laboral)', url: 'https://web.larioja.org/bor-portada/boranuncio?n=41846050-2-HTML-579228-X' },
  },
  {
    municipio: 'Ceuta', slug: 'ceuta-ciudad', comunidad: 'ceuta', capital: 'ceuta-ciudad', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-03-10', nombre: 'Fiesta de Culminación de Ramadán (Eid al-Fitr)' }, { fecha: '2027-09-02', nombre: 'Día de Ceuta' }],
    fuente: { texto: 'BOCCE n.º 6.666, 3-nov-2026: Resolución de 28-oct-2026 de la Delegación del Gobierno en Ceuta, fiestas locales de 2027', url: 'https://www.ceuta.es/ceuta/component/jdownloads/finish/1983-noviembre/23314-bocce-6666-03-11-2026?Itemid=534' },
  },
  {
    municipio: 'Pamplona', slug: 'pamplona', comunidad: 'navarra', capital: 'pamplona', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-11-29', nombre: 'San Saturnino' }, { fecha: '2027-12-03', nombre: 'San Francisco Javier (Día de Navarra)' }],
    fuente: { texto: 'BON n.º 243, 4-dic-2026: Resolución 584/2026, de 19 de noviembre, del director general de Economía Social y Trabajo, fiestas locales de 2027 en Navarra (el 3 de diciembre, fiesta local común a toda Navarra, por la Resolución 232/2026, BON n.º 103, 28-may-2026)', url: 'https://bon.navarra.es/es/anuncio/-/texto/2026/243/20' },
  },
  {
    municipio: 'Huesca', slug: 'huesca', comunidad: 'aragon', capital: 'huesca', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-01-22', nombre: 'San Vicente' }, { fecha: '2027-08-10', nombre: 'San Lorenzo' }],
    fuente: { texto: 'BOA n.º 230, 27-nov-2026: Resolución de 13-nov-2026 del Director General de Trabajo, fiestas locales de 2027 en las provincias de Huesca, Teruel y Zaragoza', url: 'https://www.boa.aragon.es/cgi-bin/EBOA/BRSCGI?CMD=VEROBJ&MLKOB=1476882940808' },
  },
  {
    municipio: 'Teruel', slug: 'teruel', comunidad: 'aragon', capital: 'teruel', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-03-30', nombre: 'Fiesta local' }, { fecha: '2027-07-12', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOA n.º 230, 27-nov-2026: Resolución de 13-nov-2026 del Director General de Trabajo, fiestas locales de 2027 en las provincias de Huesca, Teruel y Zaragoza', url: 'https://www.boa.aragon.es/cgi-bin/EBOA/BRSCGI?CMD=VEROBJ&MLKOB=1476882940808' },
  },
  {
    municipio: 'Zaragoza', slug: 'zaragoza', comunidad: 'aragon', capital: 'zaragoza', anio: 2027, estado: 'boletin',
    dias: [{ fecha: '2027-01-29', nombre: 'San Valero' }, { fecha: '2027-03-05', nombre: 'Cincomarzada' }],
    fuente: { texto: 'BOA n.º 230, 27-nov-2026: Resolución de 13-nov-2026 del Director General de Trabajo, fiestas locales de 2027 en las provincias de Huesca, Teruel y Zaragoza', url: 'https://www.boa.aragon.es/cgi-bin/EBOA/BRSCGI?CMD=VEROBJ&MLKOB=1476882940808' },
  },
  {
    municipio: 'Barcelona', slug: 'barcelona', comunidad: 'cataluna', capital: 'barcelona', anio: 2027, estado: 'pleno',
    dias: [{ fecha: '2027-05-17', nombre: 'Lunes de Pascua Granada' }, { fecha: '2027-09-24', nombre: 'La Mercè' }],
    fuente: { texto: 'Ayuntamiento de Barcelona: Decreto de Alcaldía de 4-jun-2026 por el que se fijan las fiestas locales de 2027 (Gaseta Municipal)', url: 'https://ajuntament.barcelona.cat/dretsidiversitat/es/detail/festes-estatals-i-autonomiques-a-catalunya-i-locals-a-barcelona-al-2027_99400777767' },
  },
  {
    municipio: 'Girona', slug: 'girona', comunidad: 'cataluna', capital: 'girona', anio: 2027, estado: 'pleno',
    dias: [{ fecha: '2027-07-26', nombre: 'Fiesta local' }, { fecha: '2027-10-29', nombre: 'Sant Narcís' }],
    fuente: { texto: 'Ayuntamiento de Girona: fiestas locales de 2027, acuerdo del Pleno de 13 de julio', url: 'https://seu.girona.cat/portal/girona_ca/ajuntament/calendari/' },
  },
  {
    municipio: 'Lleida', slug: 'lleida', comunidad: 'cataluna', capital: 'lleida', anio: 2027, estado: 'pleno',
    dias: [{ fecha: '2027-05-11', nombre: 'Sant Anastasi' }, { fecha: '2027-09-29', nombre: 'Sant Miquel' }],
    fuente: { texto: 'La Paeria (Ayuntamiento de Lleida): calendario laboral de 2027', url: 'https://www.paeria.cat/ca/ciutat/calendaris/calendari-laboral' },
  },
  {
    municipio: 'Tarragona', slug: 'tarragona', comunidad: 'cataluna', capital: 'tarragona', anio: 2027, estado: 'pleno',
    dias: [{ fecha: '2027-08-19', nombre: 'Sant Magí' }, { fecha: '2027-09-23', nombre: 'Santa Tecla' }],
    fuente: { texto: 'Ayuntamiento de Tarragona: calendario de fiestas laborales de 2027, acuerdo del Consell Plenari de 19-jun-2026', url: 'https://www.tarragona.cat/comerc/espai-dels-professionals/calendari-de-festes-laborals/calendari-de-festes-laborals-2027' },
  },
  // Ciudades grandes que no son capital, con ficha propia (7-dic-2026). Solo con su boletín oficial.
  {
    municipio: 'Jerez de la Frontera', slug: 'jerez-de-la-frontera', comunidad: 'andalucia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Cádiz' },
    dias: [{ fecha: '2027-04-26', nombre: 'Fiesta local' }, { fecha: '2027-09-24', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Marbella', slug: 'marbella', comunidad: 'andalucia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Málaga' },
    dias: [{ fecha: '2027-06-11', nombre: 'Fiesta local' }, { fecha: '2027-10-19', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Dos Hermanas', slug: 'dos-hermanas', comunidad: 'andalucia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Sevilla' },
    dias: [{ fecha: '2027-04-29', nombre: 'Fiesta local' }, { fecha: '2027-07-26', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Algeciras', slug: 'algeciras', comunidad: 'andalucia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Cádiz' },
    dias: [{ fecha: '2027-06-23', nombre: 'Fiesta local' }, { fecha: '2027-07-16', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Roquetas de Mar', slug: 'roquetas-de-mar', comunidad: 'andalucia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Almería' },
    dias: [{ fecha: '2027-07-26', nombre: 'Fiesta local' }, { fecha: '2027-10-07', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'El Ejido', slug: 'el-ejido', comunidad: 'andalucia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Almería' },
    dias: [{ fecha: '2027-04-26', nombre: 'Fiesta local' }, { fecha: '2027-06-28', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Vélez-Málaga', slug: 'velez-malaga', comunidad: 'andalucia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Málaga' },
    dias: [{ fecha: '2027-07-26', nombre: 'Fiesta local' }, { fecha: '2027-10-01', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Mijas', slug: 'mijas', comunidad: 'andalucia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Málaga' },
    dias: [{ fecha: '2027-09-08', nombre: 'Fiesta local' }, { fecha: '2027-10-15', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Fuengirola', slug: 'fuengirola', comunidad: 'andalucia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Málaga' },
    dias: [{ fecha: '2027-07-16', nombre: 'Fiesta local' }, { fecha: '2027-10-07', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'San Fernando', slug: 'san-fernando', comunidad: 'andalucia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Cádiz' },
    dias: [{ fecha: '2027-07-16', nombre: 'Fiesta local' }, { fecha: '2027-09-24', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'El Puerto de Santa María', slug: 'el-puerto-de-santa-maria', comunidad: 'andalucia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Cádiz' },
    dias: [{ fecha: '2027-06-07', nombre: 'Fiesta local' }, { fecha: '2027-09-08', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Chiclana de la Frontera', slug: 'chiclana-de-la-frontera', comunidad: 'andalucia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Cádiz' },
    dias: [{ fecha: '2027-06-11', nombre: 'Fiesta local' }, { fecha: '2027-09-08', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Torremolinos', slug: 'torremolinos', comunidad: 'andalucia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Málaga' },
    dias: [{ fecha: '2027-07-16', nombre: 'Fiesta local' }, { fecha: '2027-09-29', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Benalmádena', slug: 'benalmadena', comunidad: 'andalucia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Málaga' },
    dias: [{ fecha: '2027-06-24', nombre: 'Fiesta local' }, { fecha: '2027-07-16', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Estepona', slug: 'estepona', comunidad: 'andalucia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Málaga' },
    dias: [{ fecha: '2027-05-15', nombre: 'Fiesta local' }, { fecha: '2027-07-16', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Motril', slug: 'motril', comunidad: 'andalucia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Granada' },
    dias: [{ fecha: '2027-05-03', nombre: 'Fiesta local' }, { fecha: '2027-06-24', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Linares', slug: 'linares', comunidad: 'andalucia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Jaén' },
    dias: [{ fecha: '2027-08-05', nombre: 'Fiesta local' }, { fecha: '2027-08-28', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Alcalá de Guadaíra', slug: 'alcala-de-guadaira', comunidad: 'andalucia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Sevilla' },
    dias: [{ fecha: '2027-06-04', nombre: 'Fiesta local' }, { fecha: '2027-09-21', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Sanlúcar de Barrameda', slug: 'sanlucar-de-barrameda', comunidad: 'andalucia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Cádiz' },
    dias: [{ fecha: '2027-05-31', nombre: 'Fiesta local' }, { fecha: '2027-10-18', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'La Línea de la Concepción', slug: 'la-linea-de-la-concepcion', comunidad: 'andalucia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Cádiz' },
    dias: [{ fecha: '2027-07-20', nombre: 'Fiesta local' }, { fecha: '2027-07-26', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Utrera', slug: 'utrera', comunidad: 'andalucia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Sevilla' },
    dias: [{ fecha: '2027-06-24', nombre: 'Fiesta local' }, { fecha: '2027-09-08', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Rincón de la Victoria', slug: 'rincon-de-la-victoria', comunidad: 'andalucia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Málaga' },
    dias: [{ fecha: '2027-07-16', nombre: 'Fiesta local' }, { fecha: '2027-10-07', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOJA n.º 210, 29-oct-2026: relación de fiestas locales de 2027 en Andalucía', url: 'https://www.juntadeandalucia.es/boja/2026/210/25' },
  },
  {
    municipio: 'Telde', slug: 'telde', comunidad: 'canarias', anio: 2027, estado: 'boletin', ficha: { provincia: 'Las Palmas', isla: 'Gran Canaria' },
    dias: [{ fecha: '2027-06-24', nombre: 'San Juan Bautista' }, { fecha: '2027-11-17', nombre: 'San Gregorio Taumaturgo' }],
    fuente: { texto: 'BOC n.º 168, 21-ago-2026: Orden de 7 de agosto de 2026, fiestas locales de cada municipio de Canarias para 2027', url: 'https://sede.gobiernodecanarias.org/boc/boc-a-2026-168-3035.pdf' },
  },
  {
    municipio: 'San Cristóbal de La Laguna', slug: 'san-cristobal-de-la-laguna', comunidad: 'canarias', anio: 2027, estado: 'boletin', ficha: { provincia: 'Santa Cruz de Tenerife', isla: 'Tenerife' },
    dias: [{ fecha: '2027-02-09', nombre: 'Martes de Carnaval' }, { fecha: '2027-09-14', nombre: 'Santísimo Cristo de La Laguna' }],
    fuente: { texto: 'BOC n.º 168, 21-ago-2026: Orden de 7 de agosto de 2026, fiestas locales de cada municipio de Canarias para 2027', url: 'https://sede.gobiernodecanarias.org/boc/boc-a-2026-168-3035.pdf' },
  },
  {
    municipio: 'Arona', slug: 'arona', comunidad: 'canarias', anio: 2027, estado: 'boletin', ficha: { provincia: 'Santa Cruz de Tenerife', isla: 'Tenerife' },
    dias: [{ fecha: '2027-02-09', nombre: 'Martes de Carnaval' }, { fecha: '2027-10-04', nombre: 'Santísimo Cristo de la Salud' }],
    fuente: { texto: 'BOC n.º 168, 21-ago-2026: Orden de 7 de agosto de 2026, fiestas locales de cada municipio de Canarias para 2027', url: 'https://sede.gobiernodecanarias.org/boc/boc-a-2026-168-3035.pdf' },
  },
  {
    municipio: 'Santa Lucía de Tirajana', slug: 'santa-lucia-de-tirajana', comunidad: 'canarias', anio: 2027, estado: 'boletin', ficha: { provincia: 'Las Palmas', isla: 'Gran Canaria' },
    dias: [{ fecha: '2027-02-09', nombre: 'Martes de Carnaval' }, { fecha: '2027-12-13', nombre: 'Santa Lucía' }],
    fuente: { texto: 'BOC n.º 168, 21-ago-2026: Orden de 7 de agosto de 2026, fiestas locales de cada municipio de Canarias para 2027', url: 'https://sede.gobiernodecanarias.org/boc/boc-a-2026-168-3035.pdf' },
  },
  {
    municipio: 'San Bartolomé de Tirajana', slug: 'san-bartolome-de-tirajana', comunidad: 'canarias', anio: 2027, estado: 'boletin', ficha: { provincia: 'Las Palmas', isla: 'Gran Canaria' },
    dias: [{ fecha: '2027-03-12', nombre: 'Día del Turista' }, { fecha: '2027-08-24', nombre: 'San Bartolomé' }],
    fuente: { texto: 'BOC n.º 168, 21-ago-2026: Orden de 7 de agosto de 2026, fiestas locales de cada municipio de Canarias para 2027', url: 'https://sede.gobiernodecanarias.org/boc/boc-a-2026-168-3035.pdf' },
  },
  {
    municipio: 'Arrecife', slug: 'arrecife', comunidad: 'canarias', anio: 2027, estado: 'boletin', ficha: { provincia: 'Las Palmas', isla: 'Lanzarote y La Graciosa' },
    dias: [{ fecha: '2027-02-09', nombre: 'Martes de Carnaval' }, { fecha: '2027-08-25', nombre: 'San Ginés' }],
    fuente: { texto: 'BOC n.º 168, 21-ago-2026: Orden de 7 de agosto de 2026, fiestas locales de cada municipio de Canarias para 2027', url: 'https://sede.gobiernodecanarias.org/boc/boc-a-2026-168-3035.pdf' },
  },
  {
    municipio: 'Granadilla de Abona', slug: 'granadilla-de-abona', comunidad: 'canarias', anio: 2027, estado: 'boletin', ficha: { provincia: 'Santa Cruz de Tenerife', isla: 'Tenerife' },
    dias: [{ fecha: '2027-02-09', nombre: 'Martes de Carnaval' }, { fecha: '2027-06-14', nombre: 'San Antonio de Padua' }],
    fuente: { texto: 'BOC n.º 168, 21-ago-2026: Orden de 7 de agosto de 2026, fiestas locales de cada municipio de Canarias para 2027', url: 'https://sede.gobiernodecanarias.org/boc/boc-a-2026-168-3035.pdf' },
  },
  {
    municipio: 'Adeje', slug: 'adeje', comunidad: 'canarias', anio: 2027, estado: 'boletin', ficha: { provincia: 'Santa Cruz de Tenerife', isla: 'Tenerife' },
    dias: [{ fecha: '2027-01-20', nombre: 'San Sebastián' }, { fecha: '2027-10-11', nombre: 'Santa Úrsula' }],
    fuente: { texto: 'BOC n.º 168, 21-ago-2026: Orden de 7 de agosto de 2026, fiestas locales de cada municipio de Canarias para 2027', url: 'https://sede.gobiernodecanarias.org/boc/boc-a-2026-168-3035.pdf' },
  },
  {
    municipio: 'Cartagena', slug: 'cartagena', comunidad: 'murcia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Murcia' },
    dias: [{ fecha: '2027-01-07', nombre: 'Fiesta local' }, { fecha: '2027-09-24', nombre: 'Fiesta local' }],
    fuente: { texto: 'BORM n.º 171, 27-jul-2026: Resolución de la Dirección General de Trabajo con el calendario de fiestas laborales de 2027', url: 'https://www.borm.es/services/anuncio/844400/pdf' },
  },
  {
    municipio: 'Lorca', slug: 'lorca', comunidad: 'murcia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Murcia' },
    dias: [{ fecha: '2027-09-08', nombre: 'Fiesta local' }, { fecha: '2027-11-23', nombre: 'Fiesta local' }],
    fuente: { texto: 'BORM n.º 171, 27-jul-2026: Resolución de la Dirección General de Trabajo con el calendario de fiestas laborales de 2027', url: 'https://www.borm.es/services/anuncio/844400/pdf' },
  },
  {
    municipio: 'Molina de Segura', slug: 'molina-de-segura', comunidad: 'murcia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Murcia' },
    dias: [{ fecha: '2027-01-22', nombre: 'Fiesta local' }, { fecha: '2027-09-20', nombre: 'Fiesta local' }],
    fuente: { texto: 'BORM n.º 171, 27-jul-2026: Resolución de la Dirección General de Trabajo con el calendario de fiestas laborales de 2027', url: 'https://www.borm.es/services/anuncio/844400/pdf' },
  },
  {
    municipio: 'Vigo', slug: 'vigo', comunidad: 'galicia', anio: 2027, estado: 'boletin', ficha: { provincia: 'Pontevedra' },
    dias: [{ fecha: '2027-03-29', nombre: 'Fiesta local' }, { fecha: '2027-08-16', nombre: 'Fiesta local' }],
    fuente: { texto: 'DOG, 26-oct-2026: Resolución de 15 de octubre de 2026 con las fiestas locales de 2027 en Galicia', url: 'https://www.xunta.gal/dog/Publicados/2026/20261026/AnuncioG0767-161026-0001_es.html' },
  },
  {
    municipio: 'Santiago de Compostela', slug: 'santiago-de-compostela', comunidad: 'galicia', anio: 2027, estado: 'boletin', ficha: { provincia: 'A Coruña' },
    dias: [{ fecha: '2027-05-06', nombre: 'Ascensión' }, { fecha: '2027-08-16', nombre: 'San Roque' }],
    fuente: { texto: 'DOG, 26-oct-2026: Resolución de 15 de octubre de 2026 con las fiestas locales de 2027 en Galicia', url: 'https://www.xunta.gal/dog/Publicados/2026/20261026/AnuncioG0767-161026-0001_es.html' },
  },
  {
    municipio: 'Ferrol', slug: 'ferrol', comunidad: 'galicia', anio: 2027, estado: 'boletin', ficha: { provincia: 'A Coruña' },
    dias: [{ fecha: '2027-01-07', nombre: 'San Xiao' }, { fecha: '2027-03-29', nombre: 'Nuestra Señora de Chamorro' }],
    fuente: { texto: 'DOG, 26-oct-2026: Resolución de 15 de octubre de 2026 con las fiestas locales de 2027 en Galicia', url: 'https://www.xunta.gal/dog/Publicados/2026/20261026/AnuncioG0767-161026-0001_es.html' },
  },
  {
    municipio: 'Gijón', slug: 'gijon', comunidad: 'asturias', anio: 2027, estado: 'boletin', ficha: { provincia: 'Asturias' },
    dias: [{ fecha: '2027-02-09', nombre: 'Carnaval / Antroxu' }, { fecha: '2027-06-29', nombre: 'San Pedro' }],
    fuente: { texto: 'BOPA, 10-jun-2026: calendario de fiestas locales de 2027 en Asturias (cód. 2026-04656)', url: 'https://www.asturias.es/bopa/2026/06/10/2026-04656.pdf' },
  },
  {
    municipio: 'Avilés', slug: 'aviles', comunidad: 'asturias', anio: 2027, estado: 'boletin', ficha: { provincia: 'Asturias' },
    dias: [{ fecha: '2027-03-29', nombre: 'Lunes de Pascua' }, { fecha: '2027-08-28', nombre: 'San Agustín' }],
    fuente: { texto: 'BOPA, 10-jun-2026: calendario de fiestas locales de 2027 en Asturias (cód. 2026-04656)', url: 'https://www.asturias.es/bopa/2026/06/10/2026-04656.pdf' },
  },
  {
    municipio: 'Mérida', slug: 'merida', comunidad: 'extremadura', anio: 2027, estado: 'boletin', ficha: { provincia: 'Badajoz' },
    dias: [{ fecha: '2027-05-13', nombre: 'Fiesta local' }, { fecha: '2027-12-10', nombre: 'Fiesta local' }],
    fuente: { texto: 'DOE n.º 207, 27-oct-2026: fiestas locales de 2027 en Extremadura', url: 'https://doe.juntaex.es/pdfs/doe/2026/2070o/26062650.pdf' },
  },
  {
    municipio: 'Barakaldo', slug: 'barakaldo', comunidad: 'pais-vasco', anio: 2027, estado: 'boletin', ficha: { provincia: 'Bizkaia' },
    dias: [{ fecha: '2027-07-16', nombre: 'Nuestra Señora del Carmen' }, { fecha: '2027-07-31', nombre: 'San Ignacio de Loyola (todo Bizkaia)' }],
    fuente: { texto: 'BOB n.º 181, 22-sep-2026: Resolución de 12 de septiembre de 2026, fiestas locales de Bizkaia para 2027', url: 'https://www.bizkaia.eus/lehendakaritza/Bao_bob/2026/09/22/III-145_cas.pdf' },
  },
  {
    municipio: 'Getxo', slug: 'getxo', comunidad: 'pais-vasco', anio: 2027, estado: 'boletin', ficha: { provincia: 'Bizkaia' },
    dias: [{ fecha: '2027-07-31', nombre: 'San Ignacio de Loyola (todo Bizkaia)' }, { fecha: '2027-09-24', nombre: 'Las Mercedes' }],
    fuente: { texto: 'BOB n.º 181, 22-sep-2026: Resolución de 12 de septiembre de 2026, fiestas locales de Bizkaia para 2027', url: 'https://www.bizkaia.eus/lehendakaritza/Bao_bob/2026/09/22/III-145_cas.pdf' },
  },
  {
    municipio: 'Irun', slug: 'irun', comunidad: 'pais-vasco', anio: 2027, estado: 'boletin', ficha: { provincia: 'Gipuzkoa' },
    dias: [{ fecha: '2027-06-30', nombre: 'Fiesta local' }, { fecha: '2027-07-31', nombre: 'San Ignacio de Loyola (todo Gipuzkoa)' }],
    fuente: { texto: 'BOG n.º 187, 1-oct-2026: calendario de fiestas locales de Gipuzkoa para 2027', url: 'https://egoitza.gipuzkoa.eus/gao-bog/castell/bog/2026/10/01/c2606250.pdf' },
  },
  // Comunitat Valenciana (11-dic-2026): DOGV n.º 10508. Alcoy, más arriba.
  {
    municipio: 'Elche', slug: 'elche', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Alicante' },
    dias: [{ fecha: '2027-04-05', nombre: 'San Vicente Ferrer' }, { fecha: '2027-12-29', nombre: 'Venida de la Virgen' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Torrevieja', slug: 'torrevieja', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Alicante' },
    dias: [{ fecha: '2027-04-05', nombre: 'San Vicente Ferrer' }, { fecha: '2027-07-16', nombre: 'Virgen del Carmen' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Orihuela', slug: 'orihuela', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Alicante' },
    dias: [{ fecha: '2027-07-17', nombre: 'Gloriosa Enseña del Oriol y Fiestas de la Reconquista' }, { fecha: '2027-09-08', nombre: 'Virgen de Monserrate' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Benidorm', slug: 'benidorm', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Alicante' },
    dias: [{ fecha: '2027-11-15', nombre: 'Fiesta local' }, { fecha: '2027-11-16', nombre: 'Fiesta local' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'San Vicente del Raspeig', slug: 'san-vicente-del-raspeig', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Alicante' },
    dias: [{ fecha: '2027-04-05', nombre: 'Fiestas Patronales y de Moros y Cristianos' }, { fecha: '2027-04-06', nombre: 'Fiestas Patronales y de Moros y Cristianos' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Elda', slug: 'elda', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Alicante' },
    dias: [{ fecha: '2027-09-08', nombre: 'Fiestas Patronales' }, { fecha: '2027-09-09', nombre: 'Fiestas Patronales' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Petrer', slug: 'petrer', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Alicante' },
    dias: [{ fecha: '2027-05-17', nombre: 'Fiestas de Moros y Cristianos' }, { fecha: '2027-10-07', nombre: 'Virgen del Remedio' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Villena', slug: 'villena', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Alicante' },
    dias: [{ fecha: '2027-04-05', nombre: 'San Vicente' }, { fecha: '2027-09-10', nombre: 'Día posterior a las Fiestas Patronales' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Dénia', slug: 'denia', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Alicante' },
    dias: [{ fecha: '2027-07-07', nombre: 'Santísima Sangre' }, { fecha: '2027-08-16', nombre: 'San Roque' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Vila-real', slug: 'vila-real', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Castellón' },
    dias: [{ fecha: '2027-04-05', nombre: 'Fiesta local' }, { fecha: '2027-05-17', nombre: 'Fiesta local' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Burriana', slug: 'burriana', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Castellón' },
    dias: [{ fecha: '2027-02-03', nombre: 'San Blas' }, { fecha: '2027-09-08', nombre: 'Virgen de la Misericordia' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Vinaròs', slug: 'vinaros', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Castellón' },
    dias: [{ fecha: '2027-01-20', nombre: 'San Sebastián' }, { fecha: '2027-06-24', nombre: 'San Juan' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Torrent', slug: 'torrent', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Valencia' },
    dias: [{ fecha: '2027-04-05', nombre: 'San Vicente Ferrer' }, { fecha: '2027-07-30', nombre: 'Santos Patrones' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Gandia', slug: 'gandia', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Valencia' },
    dias: [{ fecha: '2027-04-05', nombre: 'San Vicente Ferrer' }, { fecha: '2027-10-04', nombre: 'San Francisco de Borja - Feria de Gandia' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Paterna', slug: 'paterna', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Valencia' },
    dias: [{ fecha: '2027-04-05', nombre: 'San Vicente Ferrer' }, { fecha: '2027-08-30', nombre: 'Santísimo Cristo de la Fe' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Sagunto', slug: 'sagunto', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Valencia' },
    dias: [{ fecha: '2027-04-05', nombre: 'San Vicente Ferrer' }, { fecha: '2027-07-30', nombre: 'Santos Abdón y Senén' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Mislata', slug: 'mislata', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Valencia' },
    dias: [{ fecha: '2027-04-05', nombre: 'San Vicente Ferrer' }, { fecha: '2027-08-30', nombre: 'Nuestra Señora de los Ángeles' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Alzira', slug: 'alzira', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Valencia' },
    dias: [{ fecha: '2027-04-05', nombre: 'San Vicente Ferrer' }, { fecha: '2027-07-23', nombre: 'San Bernardo' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Burjassot', slug: 'burjassot', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Valencia' },
    dias: [{ fecha: '2027-08-16', nombre: 'San Roque' }, { fecha: '2027-09-30', nombre: 'Virgen de la Cabeza' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Ontinyent', slug: 'ontinyent', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Valencia' },
    dias: [{ fecha: '2027-08-23', nombre: 'Lunes de fiestas de Moros y Cristianos' }, { fecha: '2027-11-22', nombre: 'Lunes de Feria' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Xàtiva', slug: 'xativa', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Valencia' },
    dias: [{ fecha: '2027-04-05', nombre: 'Pascua de San Vicente Ferrer' }, { fecha: '2027-08-05', nombre: 'Nuestra Señora' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Manises', slug: 'manises', comunidad: 'comunitat-valenciana', anio: 2027, estado: 'boletin', ficha: { provincia: 'Valencia' },
    dias: [{ fecha: '2027-04-05', nombre: 'San Vicente Ferrer' }, { fecha: '2027-07-19', nombre: 'Santas Justa y Rufina' }],
    fuente: { texto: 'DOGV n.º 10508, 4-dic-2026: Resolución de 25 de noviembre de 2026, fiestas locales de 2027 de los municipios de la Comunitat Valenciana', url: 'https://habitatge.gva.es/documents/21189/9578859/Festivos+locales+CAS.pdf/0e5872c2-74ca-44cc-076e-0fbfe0489356?t=1796383144645' },
  },
  {
    municipio: 'Móstoles', slug: 'mostoles', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-05-15', nombre: 'Fiesta local' }, { fecha: '2027-09-13', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'Alcalá de Henares', slug: 'alcala-de-henares', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-08-06', nombre: 'Fiesta local' }, { fecha: '2027-10-09', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'Fuenlabrada', slug: 'fuenlabrada', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-03-09', nombre: 'Fiesta local' }, { fecha: '2027-09-14', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'Getafe', slug: 'getafe', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-05-06', nombre: 'Fiesta local' }, { fecha: '2027-05-17', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'Alcorcón', slug: 'alcorcon', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-03-29', nombre: 'Fiesta local' }, { fecha: '2027-09-08', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'Torrejón de Ardoz', slug: 'torrejon-de-ardoz', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-06-21', nombre: 'Fiesta local' }, { fecha: '2027-06-22', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'Parla', slug: 'parla', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-06-14', nombre: 'Fiesta local' }, { fecha: '2027-09-13', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'Alcobendas', slug: 'alcobendas', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-01-25', nombre: 'Fiesta local' }, { fecha: '2027-05-15', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'Las Rozas de Madrid', slug: 'las-rozas-de-madrid', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-05-03', nombre: 'Fiesta local' }, { fecha: '2027-09-29', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'Pozuelo de Alarcón', slug: 'pozuelo-de-alarcon', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-07-16', nombre: 'Fiesta local' }, { fecha: '2027-09-06', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'Rivas-Vaciamadrid', slug: 'rivas-vaciamadrid', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-05-13', nombre: 'Fiesta local' }, { fecha: '2027-05-14', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'Coslada', slug: 'coslada', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-05-15', nombre: 'Fiesta local' }, { fecha: '2027-06-14', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'Valdemoro', slug: 'valdemoro', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-05-10', nombre: 'Fiesta local' }, { fecha: '2027-09-08', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'Majadahonda', slug: 'majadahonda', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-09-14', nombre: 'Fiesta local' }, { fecha: '2027-11-25', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'Collado Villalba', slug: 'collado-villalba', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-06-11', nombre: 'Fiesta local' }, { fecha: '2027-07-23', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'Aranjuez', slug: 'aranjuez', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-05-28', nombre: 'Fiesta local' }, { fecha: '2027-09-06', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'Arganda del Rey', slug: 'arganda-del-rey', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-09-10', nombre: 'Fiesta local' }, { fecha: '2027-09-13', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'Boadilla del Monte', slug: 'boadilla-del-monte', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-05-17', nombre: 'Fiesta local' }, { fecha: '2027-10-04', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'Pinto', slug: 'pinto', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-05-15', nombre: 'Fiesta local' }, { fecha: '2027-12-20', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'Colmenar Viejo', slug: 'colmenar-viejo', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-08-30', nombre: 'Fiesta local' }, { fecha: '2027-08-31', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
  {
    municipio: 'Tres Cantos', slug: 'tres-cantos', comunidad: 'madrid', anio: 2027, estado: 'boletin', ficha: { provincia: 'Madrid' },
    dias: [{ fecha: '2027-03-22', nombre: 'Fiesta local' }, { fecha: '2027-06-24', nombre: 'Fiesta local' }],
    fuente: { texto: 'BOCM n.º 299, 14-dic-2026: Resolución de 2 de diciembre de 2026, fiestas laborales de ámbito local en la Comunidad de Madrid para 2027', url: 'https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/14/BOCM-20261214-29.PDF' },
  },
];

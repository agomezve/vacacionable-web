// Ruta: src/lib/hoja.ts
// Calendario anual en una hoja A4 apaisada (842×595 puntos): un solo trazado que se guarda como PDF
// (texto y formas, sin librerías) y como imagen PNG (satori + resvg, los mismos que las Open Graph).
// Los usan src/pages/calendarios/*, y salen de los mismos festivos que la ficha.
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { absoluteUrl } from '../config/site';
import { ANIO, DIAS_CORTOS, FUENTE_BOE, MESES_NOMBRE, calendario, diaSemana, fmtMini, nombreDia } from './festivos';
import { festivosDe, type Territorio } from './territorio';

export const ANCHO = 842;
export const ALTO = 595;
/** Nombre del archivo, sin extensión: describe lo que es para quien lo descarga y para Google Imágenes. */
export const archivoHoja = (slug: string) => `calendario-laboral-${ANIO}-${slug}`;

interface Caja { tipo: 'caja'; x: number; y: number; w: number; h: number; r: number; color: string }
/** `y` es la línea base. Con `centro`, `x` es el centro del texto. */
interface Texto { tipo: 'texto'; x: number; y: number; t: string; tam: number; negrita?: boolean; color: string; centro?: boolean }
type Trazo = Caja | Texto;

const TINTA = '#0f172a';
const GRIS = '#475569';
const COLOR = {
  nacional: { fondo: '#e11d48', texto: '#ffffff' },
  autonomica: { fondo: '#fbbf24', texto: '#451a03' },
  insular: { fondo: '#0284c7', texto: '#ffffff' },
  local: { fondo: '#0284c7', texto: '#ffffff' },
} as const;

function trazos(t: Territorio): Trazo[] {
  const out: Trazo[] = [];
  const caja = (x: number, y: number, w: number, h: number, color: string, r = 2) => out.push({ tipo: 'caja', x, y, w, h, r, color });
  const texto = (x: number, y: number, s: string, tam: number, color = TINTA, mas: Partial<Texto> = {}) => out.push({ tipo: 'texto', x, y, t: s, tam, color, ...mas });
  const lista = festivosDe(t);
  const dias = calendario(ANIO, lista);
  const M = 30;
  caja(0, 0, ANCHO, ALTO, '#ffffff', 0);

  texto(M, 44, `Calendario laboral ${ANIO} · ${t.nombre}`, 22, TINTA, { negrita: true });
  const conLocal = lista.some((f) => f.tipo === 'local' || f.tipo === 'insular');
  let lx = M;
  for (const [color, s, ancho] of [
    [COLOR.nacional.fondo, 'Festivo nacional', 92],
    ...(lista.some((f) => f.tipo === 'autonomica') ? [[COLOR.autonomica.fondo, 'Festivo autonómico', 106]] : []),
    ...(conLocal ? [[COLOR.local.fondo, 'Fiesta local o insular', 112]] : []),
    ['#e2e8f0', 'Fin de semana', 80],
  ] as [string, string, number][]) {
    caja(lx, 56, 9, 9, color);
    texto(lx + 13, 64, s, 8.5, GRIS);
    lx += ancho + 8;
  }

  // 12 meses en 4 columnas y 3 filas.
  const sep = 18;
  const anchoMes = (ANCHO - 2 * M - 3 * sep) / 4;
  const celda = anchoMes / 7;
  for (let m = 0; m < 12; m++) {
    const x0 = M + (m % 4) * (anchoMes + sep);
    const y0 = 88 + Math.floor(m / 4) * 131;
    const nombre = MESES_NOMBRE[m];
    texto(x0 + 2, y0, nombre[0].toUpperCase() + nombre.slice(1), 11, '#4338ca', { negrita: true });
    DIAS_CORTOS.forEach((d, i) => texto(x0 + celda * (i + 0.5), y0 + 12, d, 7, '#64748b', { centro: true, negrita: true }));
    const delMes = dias.filter((d) => Number(d.fecha.slice(5, 7)) === m + 1);
    const hueco = (diaSemana(delMes[0].fecha) + 6) % 7; // lunes = 0
    delMes.forEach((d, i) => {
      const col = (hueco + i) % 7;
      const y = y0 + 16 + Math.floor((hueco + i) / 7) * 16;
      const x = x0 + celda * col;
      const c = d.festivo ? COLOR[d.festivo.tipo] : d.finde ? { fondo: '#e2e8f0', texto: GRIS } : null;
      if (c) caja(x + 1, y + 0.5, celda - 2, 15, c.fondo, 3);
      texto(x + celda / 2, y + 11, String(i + 1), 8.5, c?.texto ?? TINTA, { centro: true, negrita: !!d.festivo });
    });
  }

  // Lista de festivos en 3 columnas.
  const filas = Math.ceil(lista.length / 3);
  const anchoCol = (ANCHO - 2 * M) / 3;
  lista.forEach((f, i) => {
    const x = M + Math.floor(i / filas) * anchoCol;
    const y = 486 + (i % filas) * 12;
    caja(x, y - 6.5, 7, 7, COLOR[f.tipo].fondo, 1.5);
    texto(x + 11, y, `${nombreDia(f.fecha).slice(0, 3)} ${fmtMini(f.fecha)}`, 8, TINTA, { negrita: true });
    // «La Mercè (Barcelona)» en la hoja de Barcelona: el municipio y la isla sobran.
    const nombre = f.nombre.replace(` (${t.nombre})`, '').replace(` (${t.capital?.isla})`, '');
    texto(x + 62, y, nombre, nombre.length > 46 ? 7 : 8, TINTA);
  });

  const fuente = `Fuente: ${FUENTE_BOE[ANIO].id}${t.locales ? ` y ${t.locales.fuente.texto.length > 190 ? t.locales.fuente.texto.split(' (')[0] : t.locales.fuente.texto}` : ''}.`;
  const aviso = t.locales ? '' : ` No incluye ${t.slug === 'canarias' ? 'la fiesta de cada isla ni ' : ''}las dos fiestas locales de cada municipio.`;
  texto(M, 567, `${fuente}${aviso}`, 6.5, GRIS);
  texto(M, 579, absoluteUrl(t.ruta).replace('https://', ''), 8, '#4338ca', { negrita: true });
  return out;
}

// ─── PDF ──────────────────────────────────────────────────────────────────────
const num = (n: number) => String(Math.round(n * 100) / 100);
const rgb = (hex: string) => [1, 3, 5].map((i) => num(parseInt(hex.slice(i, i + 2), 16) / 255)).join(' ');
/** Texto en WinAnsi (lo que usan las fuentes Helvetica del propio lector de PDF). */
const ansi = (s: string) => {
  const limpio = s.replace(/[–—]/g, '-').replace(/[’‘]/g, "'").replace(/[“”]/g, '"');
  const fuera = [...limpio].find((ch) => ch.charCodeAt(0) > 255);
  if (fuera) throw new Error(`El calendario en PDF no puede escribir «${fuera}» (en «${s}»)`);
  return `(${limpio.replace(/[\\()]/g, '\\$&')})`;
};
/** Solo se centran números y las iniciales de los días: anchos de Helvetica y Helvetica-Bold. */
const ANCHO_LETRA: Record<string, number> = { L: 0.611, M: 0.833, X: 0.667, J: 0.556, V: 0.667, S: 0.667, D: 0.722 };
const anchoTexto = (s: string, tam: number) => [...s].reduce((a, ch) => a + (ANCHO_LETRA[ch] ?? 0.556), 0) * tam;

function cajaPdf({ x, y, w, h, r, color }: Caja): string {
  const k = r * 0.4477;
  const a = ALTO - y; // borde de arriba
  const b = a - h;
  const d = x + w;
  return `${rgb(color)} rg ${[
    `${num(x + r)} ${num(b)} m ${num(d - r)} ${num(b)} l`,
    `${num(d - k)} ${num(b)} ${num(d)} ${num(b + k)} ${num(d)} ${num(b + r)} c ${num(d)} ${num(a - r)} l`,
    `${num(d)} ${num(a - k)} ${num(d - k)} ${num(a)} ${num(d - r)} ${num(a)} c ${num(x + r)} ${num(a)} l`,
    `${num(x + k)} ${num(a)} ${num(x)} ${num(a - k)} ${num(x)} ${num(a - r)} c ${num(x)} ${num(b + r)} l`,
    `${num(x)} ${num(b + k)} ${num(x + k)} ${num(b)} ${num(x + r)} ${num(b)} c`,
  ].join(' ')} f`;
}

export function hojaPdf(t: Territorio): Uint8Array<ArrayBuffer> {
  const contenido = trazos(t)
    .map((o) => {
      if (o.tipo === 'caja') return cajaPdf(o);
      const x = o.centro ? o.x - anchoTexto(o.t, o.tam) / 2 : o.x;
      return `BT ${rgb(o.color)} rg /${o.negrita ? 'B' : 'R'} ${num(o.tam)} Tf ${num(x)} ${num(ALTO - o.y)} Td ${ansi(o.t)} Tj ET`;
    })
    .join('\n');
  const url = absoluteUrl(t.ruta);
  const objetos = [
    '<< /Type /Catalog /Pages 2 0 R /Lang (es-ES) /ViewerPreferences << /DisplayDocTitle true >> >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${ANCHO} ${ALTO}] /Contents 4 0 R /Resources << /Font << /R 5 0 R /B 6 0 R >> >> /Annots [7 0 R] >>`,
    `<< /Length ${contenido.length} >>\nstream\n${contenido}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
    `<< /Type /Annot /Subtype /Link /Rect [30 10 480 25] /Border [0 0 0] /A << /S /URI /URI ${ansi(url)} >> >>`,
    `<< /Title ${ansi(`Calendario laboral ${ANIO} ${t.nombre}`)} /Author (Vacacionable) /Subject ${ansi(`Festivos de ${ANIO} en ${t.nombre}`)} >>`,
  ];
  let pdf = '%PDF-1.4\n%\xe2\xe3\xcf\xd3\n';
  const posiciones: number[] = [];
  objetos.forEach((o, i) => {
    posiciones.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${o}\nendobj\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objetos.length + 1}\n0000000000 65535 f \n${posiciones.map((p) => `${String(p).padStart(10, '0')} 00000 n \n`).join('')}`;
  pdf += `trailer\n<< /Size ${objetos.length + 1} /Root 1 0 R /Info 8 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Uint8Array.from(pdf, (ch) => ch.charCodeAt(0)); // Latin-1: un byte por carácter
}

// ─── PNG ──────────────────────────────────────────────────────────────────────
const require = createRequire(join(process.cwd(), 'package.json'));
const fuente = (peso: number) => readFile(require.resolve(`@fontsource/inter/files/inter-latin-${peso}-normal.woff`));
let fuentes: Promise<Buffer[]> | undefined;

export async function hojaPng(t: Territorio): Promise<Uint8Array<ArrayBuffer>> {
  const [normal, negrita] = await (fuentes ??= Promise.all([fuente(400), fuente(700)]));
  const hijos = trazos(t).map((o) =>
    o.tipo === 'caja'
      ? { type: 'div', props: { style: { position: 'absolute', left: o.x, top: o.y, width: o.w, height: o.h, borderRadius: o.r, backgroundColor: o.color } } }
      : {
          type: 'div',
          props: {
            style: {
              position: 'absolute', display: 'flex', whiteSpace: 'nowrap', fontSize: o.tam, lineHeight: 1, fontWeight: o.negrita ? 700 : 400, color: o.color,
              top: o.y - o.tam * 0.86, // de la línea base al borde de arriba de la línea (Inter)
              ...(o.centro ? { left: o.x - 20, width: 40, justifyContent: 'center' } : { left: o.x }),
            },
            children: o.t,
          },
        },
  );
  const arbol = { type: 'div', props: { style: { display: 'flex', position: 'relative', width: ANCHO, height: ALTO, backgroundColor: '#ffffff', fontFamily: 'Inter' }, children: hijos } };
  const svg = await satori(arbol as unknown as Parameters<typeof satori>[0], {
    width: ANCHO,
    height: ALTO,
    fonts: [
      { name: 'Inter', data: normal, weight: 400, style: 'normal' },
      { name: 'Inter', data: negrita, weight: 700, style: 'normal' },
    ],
  });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: ANCHO * 2 }, font: { loadSystemFonts: false } }).render().asPng();
  return new Uint8Array(png);
}

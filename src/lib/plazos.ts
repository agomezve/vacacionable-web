// Ruta: src/lib/plazos.ts
// Cómputo de plazos administrativos (Ley 39/2015, arts. 30 y 31) y judiciales (LOPJ, arts. 182, 183 y 185)
// con los festivos de festivos.ts. Se usa al generar la página y en el navegador.
import { ANIOS, festivos, fiestaEnDomingo, diaSemana, sumarDias, type Festivo } from './festivos';

export type Ambito = 'administrativo' | 'judicial';
export type Unidad = 'habiles' | 'naturales' | 'meses';
export interface Lugar {
  comunidad: string;
  municipio?: string;
  isla?: string;
}
export interface Saltado {
  fecha: string;
  motivo: string;
}
/** Devuelve el motivo por el que un día es inhábil, o null si es hábil. */
export type Inhabil = (fecha: string) => string | null;

/** Último día que se puede calcular (hay festivos oficiales hasta ese año). */
export const ULTIMO_DIA = `${Math.max(...ANIOS)}-12-31`;
const PRIMER_DIA = `${Math.min(...ANIOS)}-01-01`;

/** Función de días inhábiles para uno o varios lugares (art. 30.6: inhábil en cualquiera de ellos). */
export function inhabilesDe(lugares: Lugar[], ambito: Ambito): Inhabil {
  const mapa = new Map<string, Festivo>();
  for (const anio of ANIOS)
    for (const l of lugares)
      for (const f of festivos(l.comunidad, anio, { municipio: l.municipio, isla: l.isla })) if (!mapa.has(f.fecha)) mapa.set(f.fecha, f);
  return (fecha) => {
    const d = diaSemana(fecha);
    if (d === 0 || d === 6) return 'fin de semana';
    const f = mapa.get(fecha);
    if (f) return f.tipo === 'local' ? `fiesta local, ${f.nombre}` : f.nombre;
    if (fiestaEnDomingo(fecha)) return fiestaEnDomingo(fecha);
    if (ambito === 'judicial') {
      const md = fecha.slice(5);
      if (md.startsWith('08-')) return 'agosto, inhábil en los juzgados';
      if (md >= '12-24' || md <= '01-06') return 'del 24 de diciembre al 6 de enero, inhábil en los juzgados';
    }
    return null;
  };
}

const enRango = (f: string) => f >= PRIMER_DIA && f <= ULTIMO_DIA;

/** Suma meses con la regla del art. 30.4: mismo día del mes de vencimiento o, si no existe, el último. */
function sumarMeses(desde: string, n: number) {
  const [a, m, d] = desde.split('-').map(Number);
  const total = a * 12 + (m - 1) + n;
  const anio = Math.floor(total / 12);
  const mes = (total % 12) + 1;
  const ultimo = new Date(Date.UTC(anio, mes, 0)).getUTCDate();
  return `${anio}-${String(mes).padStart(2, '0')}-${String(Math.min(d, ultimo)).padStart(2, '0')}`;
}

export interface Resultado {
  /** Último día del plazo, o null si sale de los calendarios que tenemos. */
  fin: string | null;
  /** Días inhábiles que no cuentan (solo en plazos de días hábiles) más los que se saltan al prorrogar. */
  saltados: Saltado[];
  /** El último día caía en inhábil y se ha pasado al siguiente hábil (art. 30.5 / 185.2). */
  prorrogado: boolean;
  /** El plazo pasa por días de 2026, de los que no tenemos fiestas locales. */
  sinLocales2026: boolean;
}

/** Último día del plazo contado desde el día siguiente a `notificacion`. */
export function vencimiento(notificacion: string, n: number, unidad: Unidad, inhabil: Inhabil): Resultado {
  const saltados: Saltado[] = [];
  let fin: string;
  if (unidad === 'habiles') {
    let f = notificacion;
    let cuenta = 0;
    while (cuenta < n) {
      f = sumarDias(f, 1);
      if (!enRango(f)) return { fin: null, saltados, prorrogado: false, sinLocales2026: false };
      const motivo = inhabil(f);
      if (motivo) saltados.push({ fecha: f, motivo });
      else cuenta++;
    }
    fin = f;
  } else {
    fin = unidad === 'naturales' ? sumarDias(notificacion, n) : sumarMeses(notificacion, n);
  }
  let prorrogado = false;
  for (let motivo = inhabil(fin); motivo; motivo = inhabil(fin)) {
    if (!enRango(fin)) return { fin: null, saltados, prorrogado, sinLocales2026: false };
    saltados.push({ fecha: fin, motivo });
    fin = sumarDias(fin, 1);
    prorrogado = true;
  }
  if (!enRango(fin)) return { fin: null, saltados, prorrogado, sinLocales2026: false };
  return { fin, saltados, prorrogado, sinLocales2026: sumarDias(notificacion, 1) < '2027-01-01' };
}

// Ruta: src/pages/calendarios/[archivo].pdf.ts
// Calendario laboral en una hoja (pdf) de cada comunidad, capital y ciudad con ficha.
import type { APIRoute } from 'astro';
import { archivoHoja, hojaPdf } from '../../lib/hoja';
import { territorios, type Territorio } from '../../lib/territorio';

export function getStaticPaths() {
  return territorios().map((t) => ({ params: { archivo: archivoHoja(t.slug) }, props: { t } }));
}

export const GET: APIRoute<{ t: Territorio }> = ({ props }) =>
  new Response(hojaPdf(props.t), { headers: { 'Content-Type': 'application/pdf' } });

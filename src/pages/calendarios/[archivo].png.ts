// Ruta: src/pages/calendarios/[archivo].png.ts
// Calendario laboral en una hoja (png) de cada comunidad, capital y ciudad con ficha.
import type { APIRoute } from 'astro';
import { archivoHoja, hojaPng } from '../../lib/hoja';
import { territorios, type Territorio } from '../../lib/territorio';

export function getStaticPaths() {
  return territorios().map((t) => ({ params: { archivo: archivoHoja(t.slug) }, props: { t } }));
}

export const GET: APIRoute<{ t: Territorio }> = async ({ props }) =>
  new Response(await hojaPng(props.t), { headers: { 'Content-Type': 'image/png' } });

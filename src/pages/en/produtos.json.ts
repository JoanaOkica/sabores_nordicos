import type { APIRoute } from 'astro';
import { catalogoJson } from '../../lib/produtos-json.ts';

export const GET: APIRoute = () =>
  new Response(catalogoJson('en'), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'x-content-type-options': 'nosniff',
    },
  });

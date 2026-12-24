import type { APIRoute } from 'astro';

export const prerender = false;

export const ALL: APIRoute = () =>
  new Response(null, { status: 410, headers: { 'cache-control': 'no-store' } });

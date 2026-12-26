import type { APIRoute } from 'astro';
import { profileText } from '../lib/profile';

export const GET: APIRoute = () =>
  new Response(profileText(true), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });

import { redirect } from '@sveltejs/kit';

// The original portfolio stored this absolute URL without its protocol.
export const prerender = true;
export const GET = () => redirect(301, 'https://serverwatch.alexheffernan.dev', { external: true });

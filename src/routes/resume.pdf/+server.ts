// Served here instead of from static/, where Cloudflare and browsers would keep an old copy for hours.
import { read } from '$app/server';
import resume from '../../../content/resume.pdf?url';

export const GET = () =>
	new Response(read(resume).body, { headers: { 'content-type': 'application/pdf', 'cache-control': 'no-store' } });

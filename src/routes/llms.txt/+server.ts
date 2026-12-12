// A plain-text summary for AI assistants and agents (https://llmstxt.org).
import { posts, profile, projects } from '#lib/server/content.ts';

export const prerender = true;

export const GET = () => {
	const p = profile;
	const jobs = p.experience
		.map((e) => `- ${e.company}: ${e.roles.map((r) => `${r.title} (${r.start}–${r.end ?? 'now'})`).join(', ')}. ${e.summary}`)
		.join('\n');
	const body = `# ${p.name}

> ${p.description}

${p.intro}

Location: ${p.location}. Email: ${p.email}. GitHub: ${p.links.github}. X: ${p.links.x}. LinkedIn: ${p.links.linkedin}. Résumé: ${p.url}${p.links.resume}

## Experience
${jobs}

## Education
${p.education.map((e) => `- ${e.school}: ${e.degree}${e.honours ? ` (${e.honours})` : ''}, ${e.start}–${e.end}. ${e.detail}`).join('\n')}

## Projects
${projects.map((x) => `- [${x.title}](${p.url}/projects/${x.slug}): ${x.description.replace(/\s+/g, ' ')}`).join('\n')}

## Writing
${posts.map((x) => `- [${x.title}](${p.url}/writing/${x.slug}): ${x.description.replace(/\s+/g, ' ')}`).join('\n')}
`;
	return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};

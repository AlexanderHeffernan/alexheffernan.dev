import { a as profile, i as posts, s as projects } from "../../../chunks/content.js";
// src/routes/llms.txt/+server.ts
var prerender = true;
var GET = () => {
	const p = profile;
	const jobs = p.experience.map((e) => `- ${e.company}: ${e.roles.map((r) => `${r.title} (${r.start}–${r.end ?? "now"})`).join(", ")}. ${e.summary}`).join("\n");
	const body = `# ${p.name}

> ${p.description}

${p.intro}

Location: ${p.location}. Email: ${p.email}. GitHub: ${p.links.github}. X: ${p.links.x}. LinkedIn: ${p.links.linkedin}. Résumé: ${p.url}${p.links.resume}

## Experience
${jobs}

## Education
${p.education.map((e) => `- ${e.school}: ${e.degree}${e.honours ? ` (${e.honours})` : ""}, ${e.start}–${e.end}. ${e.detail}`).join("\n")}

## Projects
${projects.map((x) => `- [${x.title}](${p.url}/projects/${x.slug}): ${x.description.replace(/\s+/g, " ")}`).join("\n")}

## Writing
${posts.map((x) => `- [${x.title}](${p.url}/writing/${x.slug}): ${x.description.replace(/\s+/g, " ")}`).join("\n")}
`;
	return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
};
export { GET, prerender };

//# sourceMappingURL=_server.ts.js.map
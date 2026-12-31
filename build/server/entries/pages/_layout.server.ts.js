import { a as profile, t as archive } from "../../chunks/content.js";
// src/routes/+layout.server.ts
var load = () => ({
	profile,
	archive: archive.map(({ year, title, path, cover }) => ({
		year,
		title,
		path,
		cover
	})),
	updated: "2026-12-31T16:27:38+13:00"
});
export { load };

//# sourceMappingURL=_layout.server.ts.js.map
import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import { execSync } from 'node:child_process';
import { defineConfig } from 'vite';

const git = (cmd: string, fallback: string) => {
	try {
		return execSync(`git ${cmd}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() || fallback;
	} catch {
		return fallback;
	}
};

export default defineConfig({
	define: {
		// When the site last changed: the latest commit, or now for uncommitted work.
		__UPDATED__: JSON.stringify(git('log -1 --format=%cI', new Date().toISOString()))
	},
	server: { allowedHosts: true },
	ssr: { external: ['@resvg/resvg-js', 'satori'] },
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter(),
			// Served at /_app/version.json, so scripts/wait-live.sh can tell when a commit is live.
			version: { name: git('rev-parse HEAD', 'dev') },
			paths: { relative: false }
		})
	]
});

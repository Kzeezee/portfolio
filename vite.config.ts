import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-static';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';
import yaml from '@rollup/plugin-yaml';

export default defineConfig({
	plugins: [
		yaml(),
		tailwindcss(),
		sveltekit({
			adapter: adapter(),
			preprocess: [mdsvex()],
			extensions: ['.svelte', '.svx']
		})
	]
});

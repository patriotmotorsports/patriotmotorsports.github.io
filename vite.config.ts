import { defineConfig } from 'vite'
import { mdsvex } from 'mdsvex';
import { svelte } from '@sveltejs/vite-plugin-svelte'

// https://vite.dev/config/
export default defineConfig({
  plugins: [svelte()],
  base: './', 
  server: {
    port: 5173,
  },
})
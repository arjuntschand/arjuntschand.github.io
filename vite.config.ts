import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// User site (arjuntschand.github.io) is served at the domain root.
export default defineConfig({
  plugins: [react()],
  base: '/',
  define: {
    // Changes on every build; appended to the resume link so the CDN and
    // browsers never serve a stale cached PDF after a deploy.
    __BUILD_ID__: JSON.stringify(Date.now().toString(36)),
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
  },
});

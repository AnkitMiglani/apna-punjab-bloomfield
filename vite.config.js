import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'build',
    rollupOptions: {
      input: {
        home: 'index.html',
        menu: 'menu.html',
        story: 'story.html',
        catering: 'catering.html',
        contact: 'contact.html'
      }
    }
  }
});

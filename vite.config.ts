import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // The landing page arrives as prerendered HTML, so its scripts are not needed for first paint;
    // without preload hints they load at normal priority instead of competing with CSS and fonts.
    modulePreload: false,
    rolldownOptions: {
      output: {
        // Vendor libraries in their own long-cacheable chunks, fetched in parallel with the app code.
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/, priority: 4 },
            { name: 'router', test: /node_modules[\\/]react-router[\\/]/, priority: 3 },
            { name: 'motion', test: /node_modules[\\/](motion|motion-dom|motion-utils|framer-motion)[\\/]/, priority: 2 },
          ],
        },
      },
    },
  },
})

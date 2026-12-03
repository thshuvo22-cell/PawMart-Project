
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],

  // GitHub Pages deployment path
  base: '/PawMart-Project/',

  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;

          if (
            id.includes('/jspdf/') ||
            id.includes('/jspdf-autotable/') ||
            id.includes('/html2canvas/') ||
            id.includes('/canvg/') ||
            id.includes('/dompurify/')
          ) {
            return 'pdf-vendor';
          }

          if (id.includes('/recharts/') || id.includes('/d3-')) {
            return 'charts-vendor';
          }

          if (id.includes('/firebase/')) {
            return 'firebase-vendor';
          }

          if (id.includes('/swiper/')) {
            return 'swiper-vendor';
          }

          if (id.includes('/motion/')) {
            return 'motion-vendor';
          }

          if (
            /\/node_modules\/(react|react-dom|react-router|react-router-dom|scheduler)\//.test(id)
          ) {
            return 'react-vendor';
          }

          if (
            id.includes('/react-icons/') ||
            id.includes('/react-toastify/') ||
            id.includes('/sweetalert2/')
          ) {
            return 'ui-vendor';
          }

          return undefined;
        },
      },
    },
  },
});

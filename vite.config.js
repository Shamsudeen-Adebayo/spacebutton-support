import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](?:react|react-dom)/,
              priority: 30,
            },
            {
              name: 'recharts-vendor',
              test: /node_modules[\\/]recharts/,
              priority: 25,
            },
            {
              name: 'lucide-vendor',
              test: /node_modules[\\/]lucide-react/,
              priority: 20,
            },
            {
              name: 'vendor',
              test: /node_modules/,
              priority: 10,
            },
          ],
        },
      },
    },
  },
});


import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  test: {
    globals: true,

    environment: 'jsdom',

    setupFiles: './src/setupTests.js',

    coverage: {
      provider: 'v8',

      reporter: [
        'text',
        'lcov',
        'html'
      ],

      reportsDirectory: './coverage',

      include: [
        'src/App.jsx',
        'src/app/**/*.{js,jsx}',
        'src/features/**/*.{js,jsx}',
        'src/components/**/*.{js,jsx}'
      ],

      exclude: [
        'src/main.jsx',
        'src/setupTests.js',
        'src/tests/**',
        '**/*.test.{js,jsx}'
      ],

      thresholds: {
        statements: 80,
        branches: 80,
        functions: 80,
        lines: 80
      }
    }
  }
});

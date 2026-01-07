import { defineConfig } from '@voidzero-dev/vite-plus';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [tsconfigPaths({ root: '.' }) as any],
  test: {
    include: ['**/*.unit.?(c|m)[jt]s?(x)'],
    setupFiles: ['../../vitest-setup.ts'],
  },
});

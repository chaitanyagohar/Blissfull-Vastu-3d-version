import { defineConfig, globalIgnores } from 'eslint/config';
import next from 'eslint-config-next/core-web-vitals';

export default defineConfig([
  ...next,
  // Frame callbacks mutate Three.js objects and initialise procedural star fields.
  {
    files: ['components/three/*.tsx'],
    rules: { 'react-hooks/immutability': 'off', 'react-hooks/purity': 'off' }
  },
  globalIgnores(['.next/**', 'next-env.d.ts', 'playwright-report/**', 'test-results/**'])
]);

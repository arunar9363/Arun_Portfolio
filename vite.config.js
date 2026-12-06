import { execFileSync } from 'node:child_process';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function readBuildCommit() {
  try {
    const [sha, message, date] = execFileSync('git', ['log', '-1', '--format=%H%n%s%n%cI'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim().split(/\r?\n/);
    return { sha, message, date };
  } catch {
    return null;
  }
}

export default defineConfig({
  base: './',
  plugins: [react()],
  define: {
    __PORTFOLIO_COMMIT__: JSON.stringify(readBuildCommit()),
  },
});

import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';

/** Files from public/ that the app frame needs offline. Lesson pictures are saved as they are viewed. */
const PUBLIC_FILES = [
  '/manifest.webmanifest',
  '/favicon.ico',
  '/assets/icons/icon-192.png',
  '/assets/thudong/vui-mat.webp',
  '/assets/thudong/vui.webp',
];

/** Writes dist/sw.js with the exact list of files in this build. A changed build gives a changed worker. */
export function serviceWorkerPlugin(rootDir: string): Plugin {
  return {
    name: 'truong-an-service-worker',
    apply: 'build',
    writeBundle(options, bundle) {
      const distDir = options.dir ?? path.resolve(rootDir, 'dist');
      const template = fs.readFileSync(path.resolve(rootDir, 'pwa/sw.template.js'), 'utf8');
      const built = Object.keys(bundle)
        .filter((file) => /\.(?:js|css|html)$/.test(file))
        .sort();

      const hash = createHash('sha256').update(template);
      for (const file of built) hash.update(file).update(fs.readFileSync(path.resolve(distDir, file)));
      for (const url of PUBLIC_FILES) {
        const file = path.join(rootDir, 'public', url);
        // The Docker build stage has no public/ folder; the server adds those files later.
        hash.update(url).update(fs.existsSync(file) ? fs.readFileSync(file) : '');
      }

      const urls = [...built.map((file) => `/${file}`), ...PUBLIC_FILES];
      const worker = template
        .replace('__SW_VERSION__', () => hash.digest('hex').slice(0, 12))
        .replace('__SW_PRECACHE__', () => JSON.stringify(urls, null, 2));
      fs.writeFileSync(path.resolve(distDir, 'sw.js'), worker);
    },
  };
}

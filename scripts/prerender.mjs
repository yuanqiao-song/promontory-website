import { build } from 'esbuild';
import { copyFile, readFile, writeFile, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';

// Render the same React component at build time, with Vite's final asset URLs.
const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'));
try {
  await build({
    entryPoints: ['src/App.tsx'], outfile: '.prerender/app.mjs',
    bundle: true, platform: 'node', format: 'esm', jsx: 'automatic',
    external: ['react', 'react/jsx-runtime'],
    plugins: [{ name: 'prerender-assets', setup(bundler) {
      bundler.onLoad({ filter: /\.css$/ }, () => ({ contents: '', loader: 'js' }));
      bundler.onLoad({ filter: /\.(png|webp|svg)$/ }, ({ path }) => {
        const asset = Object.values(manifest).find(item => item.src && resolve(item.src) === path);
        if (!asset) throw new Error(`Missing built asset: ${path}`);
        return { contents: `export default ${JSON.stringify('/' + asset.file)}`, loader: 'js' };
      });
    }}],
  });
  const { default: App } = await import(pathToFileURL(resolve('.prerender/app.mjs')).href);
  await copyFile('src/assets/brand/promontory-linkedin-wordmark-zh-hant.png', 'dist/promontory.png');
  const html = await readFile('dist/index.html', 'utf8');
  if (!html.includes('<div id="root"></div>')) throw new Error('Missing prerender root');
  await writeFile('dist/index.html', html.replace('<div id="root"></div>', `<div id="root">${renderToString(createElement(App))}</div>`));
  console.log('Prerendered homepage: content is available before JavaScript loads.');
} finally {
  await rm('.prerender', { recursive: true, force: true });
}

'use strict'

/**
 * Fallback SPA build when the Vite CLI hangs (lucide barrel / ECANCELED).
 * Normal local path remains: `npm run build`.
 */
const { mkdirSync, readFileSync, writeFileSync, copyFileSync, existsSync } = require('fs')
const { join } = require('path')
const { spawnSync } = require('child_process')

const root = join(__dirname, '..')
const dist = join(root, 'dist')
const assets = join(dist, 'assets')
mkdirSync(assets, { recursive: true })

const utilities = readFileSync(join(__dirname, 'spa-utilities.css'), 'utf8')
const customCss = readFileSync(join(root, 'src/index.css'), 'utf8').replace(
  /@tailwind (base|components|utilities);/g,
  '',
)
const leafletCss = readFileSync(join(root, 'node_modules/leaflet/dist/leaflet.css'), 'utf8')
const gestureCss = readFileSync(
  join(root, 'node_modules/leaflet-gesture-handling/dist/leaflet-gesture-handling.css'),
  'utf8',
)

writeFileSync(join(assets, 'index.css'), `${utilities}\n${customCss}\n${leafletCss}\n${gestureCss}\n`)

const esbuildBin = join(root, 'node_modules/esbuild/bin/esbuild')
const result = spawnSync(
  esbuildBin,
  [
    'src/main.tsx',
    '--bundle',
    '--splitting',
    '--format=esm',
    '--minify',
    '--jsx=automatic',
    '--target=es2020',
    `--outdir=${assets}`,
    '--entry-names=index',
    '--chunk-names=[name]',
    '--loader:.css=empty',
    '--define:process.env.NODE_ENV="production"',
    '--define:import.meta.env.MODE="production"',
    '--define:import.meta.env.DEV=false',
    '--define:import.meta.env.PROD=true',
    '--define:import.meta.env.BASE_URL="/"',
  ],
  { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] },
)

if (result.stdout) process.stdout.write(result.stdout)
if (result.stderr) process.stderr.write(result.stderr)
if (result.status !== 0) {
  process.exit(result.status ?? 1)
}

writeFileSync(
  join(dist, 'index.html'),
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=1"
    />
    <meta name="theme-color" content="#0b1220" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <title>The Crusades (1095–1291)</title>
    <link rel="stylesheet" href="/assets/index.css" />
    <script type="module" src="/assets/index.js"></script>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
`,
)

for (const name of ['favicon.svg', 'icons.svg']) {
  const src = join(root, 'public', name)
  if (existsSync(src)) copyFileSync(src, join(dist, name))
}

console.log('spa-build-ok')

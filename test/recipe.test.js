import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../skeleton');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
const files = fs
  .readdirSync(root, { recursive: true })
  .filter((file) => fs.statSync(path.join(root, file)).isFile() && file !== 'manifest.json')
  .sort();
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('the manifest lists every skeleton file with portable paths', () => {
  assert.equal(manifest.name, 'skeleton');
  assert.deepEqual(manifest.includes.toSorted(), files);
  for (const file of manifest.includes) assert.ok(!file.startsWith('/') && !file.includes('..'), file);
  for (const file of ['package.json', 'pnpm-lock.yaml', 'index.html', 'vite.config.js', '.env.dev',
    '.env.sandbox', '.gitignore', '.kodly/skeleton.json', 'AGENTS.md', 'src/app.tsx', 'src/routes/app/route.tsx',
    'src/sdk/client.gen.ts', 'src/openapi-client-config.ts'])
    assert.ok(files.includes(file), file);
});

test('the skeleton marker matches the manifest version and survives .gitignore', () => {
  const marker = JSON.parse(read('.kodly/skeleton.json'));
  assert.deepEqual(marker, { version: manifest.version, kind: 'react' });
  const ignore = read('.gitignore').split('\n');
  assert.ok(ignore.includes('.kodly/*') && ignore.includes('!.kodly/skeleton.json'));
  assert.ok(!ignore.includes('.kodly/'), 'a directory rule cannot re-include the marker');
});

test('the shipped instructions explain how to reach a connected API in a preview', () => {
  const guide = read('AGENTS.md');
  assert.match(guide, /@\/sdk\/client\.gen/);
  assert.match(guide, /VITE_API_BASE_URL/);
  assert.match(guide, /import\.meta\.env\.DEV/);
  assert.match(guide, /changeOrigin:\s*true/);
});

// The scaffolder rewrites these tokens in every path and text file (token-mapper.ts).
test('only the intended files carry scaffolder tokens', () => {
  for (const file of files) {
    assert.ok(!path.basename(file).startsWith('Base'), `file name would be renamed: ${file}`);
    const text = read(file);
    assert.ok(!text.includes('com.template.base'), `group token in ${file}`);
    assert.ok(!/(?<![A-Za-z0-9])Base(?=[A-Z])/.test(text), `Base prefix would be rewritten in ${file}`);
    if (text.includes('template-base')) assert.ok(['package.json', 'index.html'].includes(file), file);
  }
  assert.equal(JSON.parse(read('package.json')).name, 'template-base');
  assert.match(read('index.html'), /<title>template-base<\/title>/);
});

test('the skeleton has no sign-in and keeps no session in the browser', () => {
  for (const file of files) {
    const text = read(file);
    for (const marker of ['/api/v1/auth', 'authTokenAtom', 'x-auth-token', 'atomWithStorage', 'useLogout'])
      assert.ok(!text.includes(marker), `${marker} in ${file}`);
  }
  for (const file of files) assert.ok(!file.startsWith('src/modules/auth/') && !file.startsWith('src/routes/auth/'), file);
  assert.doesNotMatch(read('src/routes/app/route.tsx'), /beforeLoad\s*:/, 'the /app route has a guard');
  assert.match(read('AGENTS.md'), /This app has no sign-in/);
});

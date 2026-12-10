import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';

// Set KODLY_SCAFFOLDER_MODULE to the dist/index.js of an installed @kodly.dev/scaffolder.
// Without it this build check is skipped; CI always sets it.
const scaffolder = process.env.KODLY_SCAFFOLDER_MODULE;
const skeleton = resolve(import.meta.dirname, '../skeleton');

test('a generated project installs from the lockfile and passes pnpm check',
  { skip: !scaffolder && 'KODLY_SCAFFOLDER_MODULE is not set', timeout: 900_000 }, async (t) => {
    const { scaffoldInit } = await import(pathToFileURL(resolve(scaffolder)).href);
    const root = mkdtempSync(join(tmpdir(), 'kodly-react-generated-'));
    t.after(() => rmSync(root, { recursive: true, force: true }));
    await scaffoldInit({ group: 'dev.kodly.qualification', projectName: 'generated-web',
      targetDir: root, templateDir: skeleton });

    const manifest = JSON.parse(readFileSync(join(skeleton, 'manifest.json'), 'utf8'));
    const generated = readdirSync(root, { recursive: true })
      .filter((file) => statSync(join(root, file)).isFile()).map((file) => relative(root, join(root, file))).sort();
    assert.deepEqual(generated, manifest.includes.toSorted(), 'the scaffolder renamed or dropped a file');
    assert.equal(JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).name, 'generated-web');
    assert.match(readFileSync(join(root, 'index.html'), 'utf8'), /<title>generated-web<\/title>/);

    for (const args of [['install', '--frozen-lockfile'], ['run', 'check']]) {
      const result = spawnSync('pnpm', args, { cwd: root, encoding: 'utf8',
        env: { ...process.env, CI: 'true' }, timeout: 600_000, maxBuffer: 16 * 1024 * 1024 });
      assert.equal(result.status, 0, `pnpm ${args.join(' ')} failed:\n${result.stdout}\n${result.stderr}`);
    }
  });

import { spawnSync } from 'node:child_process';
import {
  copyFile,
  mkdir,
  mkdtemp,
  rm,
  symlink,
  writeFile,
} from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const directory = await mkdtemp(join(tmpdir(), 'jv-money-server-only-'));

try {
  await mkdir(join(directory, 'app'));
  await mkdir(join(directory, 'server'));
  await symlink(
    fileURLToPath(new URL('../../node_modules', import.meta.url)),
    join(directory, 'node_modules'),
    'junction',
  );
  await copyFile(
    new URL('../../package.json', import.meta.url),
    join(directory, 'package.json'),
  );
  await copyFile(
    new URL('../../server/env.ts', import.meta.url),
    join(directory, 'server/env.ts'),
  );
  await writeFile(
    join(directory, 'app/layout.jsx'),
    'export default function Layout({ children }) { return <html><body>{children}</body></html>; }\n',
  );
  await writeFile(
    join(directory, 'app/page.jsx'),
    '"use client";\nimport "../server/env";\nexport default function Page() { return <p>Boundary test</p>; }\n',
  );

  const result = spawnSync(
    process.execPath,
    [require.resolve('next/dist/bin/next'), 'build', '--webpack'],
    {
      cwd: directory,
      encoding: 'utf8',
      env: { PATH: process.env.PATH, NEXT_TELEMETRY_DISABLED: '1' },
      timeout: 120_000,
    },
  );

  if (result.error) throw result.error;

  const output = `${result.stdout}\n${result.stderr}`;
  if (
    result.status === 0 ||
    !output.includes('server/env.ts') ||
    !output.includes('depends on "server-only" into a React Client Component')
  ) {
    throw new Error(
      `Expected Next.js to reject a client import of server/env.ts.\n${output}`,
    );
  }

  console.log('Next.js rejected the client import of server/env.ts.');
} finally {
  await rm(directory, { recursive: true, force: true });
}

import { access, readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const canary = 'user_test_build_canary_8ba42eb0';

if (process.env.OWNER_USER_ID !== canary) {
  throw new Error(
    'Run the demo build and scan with the synthetic OWNER_USER_ID from the CI workflow.',
  );
}

await access('.next/BUILD_ID');
const buildFiles = await readdir('.next', {
  recursive: true,
  withFileTypes: true,
});

for (const file of buildFiles) {
  if (!file.isFile()) continue;

  const path = join(file.parentPath, file.name);
  if ((await readFile(path)).includes(canary)) {
    throw new Error(`Synthetic owner value leaked into ${path}`);
  }
}

console.log('No synthetic owner value in .next build artifacts.');

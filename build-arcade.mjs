import { copyFile, cp, mkdir, readdir } from 'node:fs/promises';

const output = new URL('web-export/', import.meta.url);
const source = new URL('source/', import.meta.url);

await mkdir(new URL('source/', output), { recursive: true });
await cp(new URL('m/', import.meta.url), new URL('m/', output), { recursive: true });
await copyFile(new URL('index-debug.html', import.meta.url), new URL('index.html', output));
await copyFile(new URL('LICENSE.md', import.meta.url), new URL('LICENSE.md', output));

for (const name of await readdir(source)) {
  if (name.endsWith('.js')) await copyFile(new URL(name, source), new URL(`source/${name}`, output));
}

// Collects only the files a visitor needs into public/, which Vercel serves.
import { cp, mkdir, rm } from 'node:fs/promises';

await rm('public', { recursive: true, force: true });
await mkdir('public');
for (const item of ['index.html', 'dist', 'js', 'images']) {
  await cp(item, `public/${item}`, { recursive: true });
}
console.log('Built site in public/');

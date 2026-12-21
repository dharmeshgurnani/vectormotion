// Generates the shadcn registry (public/registry/*.json) from the block source files.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const HOMEPAGE = 'https://vectormotion.dharmeshgurnani.com';
const BLOCKS_DIR = 'src/components/vectormotion/blocks';
const DOCS_DIR = 'content/docs';
const OUT_DIR = 'public/registry';
const DEPENDENCIES = ['clsx', 'lucide-react', 'motion', 'recharts', 'tailwind-merge'];

const frontmatter = (mdx, key) =>
  mdx.match(new RegExp(`^${key}: *(.+)$`, 'm'))?.[1].trim().replace(/^(['"])(.*)\1$/, '$2');

await rm(OUT_DIR, { recursive: true, force: true });
await mkdir(OUT_DIR, { recursive: true });

const items = [];
for (const group of await readdir(DOCS_DIR, { withFileTypes: true })) {
  if (!group.isDirectory()) continue;
  for (const file of (await readdir(path.join(DOCS_DIR, group.name))).sort()) {
    if (!file.endsWith('.mdx')) continue;
    const name = path.basename(file, '.mdx');
    const mdx = await readFile(path.join(DOCS_DIR, group.name, file), 'utf8');
    const content = (await readFile(path.join(BLOCKS_DIR, group.name, `${name}.tsx`), 'utf8')).replace(/\r\n/g, '\n');
    if (/from ['"](\.|@\/)/.test(content)) throw new Error(`${name} imports a local file, so it cannot be installed on its own`);

    const item = {
      name,
      type: 'registry:block',
      title: frontmatter(mdx, 'title'),
      description: frontmatter(mdx, 'description'),
      dependencies: DEPENDENCIES.filter((dep) => new RegExp(`from ['"]${dep}(/[^'"]*)?['"]`).test(content)),
      categories: [group.name],
    };
    const source = {
      path: `${BLOCKS_DIR}/${group.name}/${name}.tsx`,
      type: 'registry:component',
      target: `components/vectormotion/${group.name}/${name}.tsx`,
    };
    items.push({ ...item, files: [source] });
    await writeFile(
      path.join(OUT_DIR, `${name}.json`),
      JSON.stringify({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...item, files: [{ ...source, content }] }, null, 2),
    );
  }
}

const registry = JSON.stringify({ $schema: 'https://ui.shadcn.com/schema/registry.json', name: 'vectormotion', homepage: HOMEPAGE, items }, null, 2);
await writeFile(path.join(OUT_DIR, 'registry.json'), registry);
await writeFile(path.join(OUT_DIR, 'index.json'), registry);
console.log(`Registry: ${items.length} blocks`);

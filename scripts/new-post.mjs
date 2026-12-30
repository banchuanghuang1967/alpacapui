// Use: npm run new -- "My post title"
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const title = process.argv.slice(2).join(' ').trim();
const slug = title.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
if (!slug) {
  console.log('Add a title that has English letters or numbers: npm run new -- "My post title"');
  process.exit(1);
}
const dir = `src/content/posts/${slug}`;
if (existsSync(dir)) {
  console.log(`${dir} already exists. Choose another title.`);
  process.exit(1);
}
const date = new Date().toLocaleDateString('en-CA');
const text = readFileSync('src/content/posts/_template/index.md', 'utf8')
  .replace(/^title:.*$/m, () => `title: ${JSON.stringify(title)}`)
  .replace(/^pubDate:.*$/m, `pubDate: ${date}`);
mkdirSync(dir);
writeFileSync(`${dir}/index.md`, text);
console.log(`Created ${dir}/index.md\nAdd your photo as ${dir}/cover.jpg, write the post, then set draft: false.`);

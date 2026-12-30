import { CATEGORIES } from '../site';
import { getPosts } from '../lib/posts';

export async function GET() {
  const posts = await getPosts();
  return Response.json(
    posts.map(({ id, data, body }) => ({
      url: `/posts/${id}/`,
      title: data.title,
      description: data.description,
      words: [
        CATEGORIES[data.category].name, ...data.tags, data.issue,
        ...Array.from((body ?? '').matchAll(/^#{2,3} (.+)$/gm), (match) => match[1]),
      ].join(' '),
    })),
  );
}

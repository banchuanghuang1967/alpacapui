import { CATEGORIES } from '../site';
import { getPosts } from '../lib/posts';

export async function GET() {
  const posts = await getPosts();
  return Response.json(
    posts.map(({ id, data }) => ({
      url: `/posts/${id}/`,
      title: data.title,
      description: data.description,
      words: [CATEGORIES[data.category].name, ...data.tags, data.issue].join(' '),
    })),
  );
}

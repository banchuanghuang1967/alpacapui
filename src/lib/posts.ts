import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE } from '../site';

export type Post = CollectionEntry<'posts'>;

// Today in the site's own time zone, as 2026-12-31
const today = () => new Date().toLocaleDateString('en-CA', { timeZone: SITE.timeZone });

// Newest first. Drafts and future posts show on your computer, never on the live site.
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) =>
    import.meta.env.DEV || (!data.draft && data.pubDate.toISOString().slice(0, 10) <= today()));
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const slugify = (text: string) =>
  text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');

export const formatDate = (date: Date) =>
  date.toLocaleDateString(SITE.lang, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export const minutes = (post: Post) => {
  const text = (post.body ?? '').replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, '');
  const chinese = (text.match(/\p{Script=Han}/gu) ?? []).length;
  const words = text.replace(/\p{Script=Han}/gu, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220 + chinese / 400));
};

// Group posts by any text field, such as tags, country or issue
export function groupBy(posts: Post[], pick: (post: Post) => string[]) {
  const groups = new Map<string, { name: string; posts: Post[] }>();
  for (const post of posts)
    for (const name of pick(post)) {
      const key = slugify(name);
      if (!groups.has(key)) groups.set(key, { name, posts: [] });
      groups.get(key)!.posts.push(post);
    }
  return groups;
}

// Same category scores 2, each shared tag scores 1
export const related = (post: Post, posts: Post[]) =>
  posts
    .filter((other) => other.id !== post.id)
    .map((other) => ({
      other,
      score: (other.data.category === post.data.category ? 2 : 0) + other.data.tags.filter((tag) => post.data.tags.includes(tag)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ other }) => other);

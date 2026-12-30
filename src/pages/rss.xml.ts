import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getImage } from 'astro:assets';
import { CATEGORIES, SITE } from '../site';
import { getPosts } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = (await getPosts()).slice(0, SITE.rssItems);
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site!,
    xmlns: { atom: 'http://www.w3.org/2005/Atom', media: 'http://search.yahoo.com/mrss/' },
    customData: `<language>${SITE.lang}</language><atom:link href="${new URL('rss.xml', context.site)}" rel="self" type="application/rss+xml"/>`,
    items: await Promise.all(
      posts.map(async ({ id, data }) => {
        const image = await getImage({ src: data.cover, width: 1200, height: 630, fit: 'cover', format: 'jpg' });
        return {
          title: data.title,
          description: data.description,
          pubDate: data.pubDate,
          link: `/posts/${id}/`,
          categories: [CATEGORIES[data.category].name, ...data.tags],
          customData: `<media:content url="${new URL(image.src, context.site)}" medium="image" type="image/jpeg" width="1200" height="630"/>`,
        };
      }),
    ),
  });
}

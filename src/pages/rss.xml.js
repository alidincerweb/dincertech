import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf(),
  );
  return rss({
    title: 'DincerTech Bilgi Merkezi',
    description: 'Kurumsal bilişim, altyapı, ERP, güvenlik ve yedekleme rehberleri.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishDate,
      link: `/blog/${post.data.slug}/`,
      categories: [post.data.category, ...post.data.tags],
    })),
    customData: '<language>tr-TR</language>',
  });
}

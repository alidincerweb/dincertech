import type { CollectionEntry } from 'astro:content';

export const normalizeBlogValue = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
    .replace(/İ/g, 'i')
    .toLocaleLowerCase('tr-TR')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const getReadingTime = (post: CollectionEntry<'blog'>) => {
  const words = (post.body || '')
    .replace(/---[\s\S]*?---/, '')
    .replace(/[`#>*_|\[\]()!-]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} dk okuma`;
};

export const getRelatedPosts = (
  post: CollectionEntry<'blog'>,
  all: CollectionEntry<'blog'>[],
  limit = 3,
) =>
  all
    .filter((candidate) => candidate.id !== post.id)
    .map((candidate) => ({
      post: candidate,
      score:
        (candidate.data.category === post.data.category ? 3 : 0) +
        candidate.data.tags.filter((tag) => post.data.tags.includes(tag)).length,
    }))
    .filter(({ score }) => score > 0)
    .sort(
      (a, b) =>
        b.score - a.score || b.post.data.publishDate.valueOf() - a.post.data.publishDate.valueOf(),
    )
    .slice(0, limit)
    .map(({ post: relatedPost }) => relatedPost);

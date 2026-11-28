import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/desk', '/proof'].map((p) => ({ url: `https://albashi.vercel.app${p}` }));
}

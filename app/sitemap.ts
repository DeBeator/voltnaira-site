import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://voltnaira.vercel.app', lastModified: new Date() },
    { url: 'https://voltnaira.vercel.app/about', lastModified: new Date() },
    { url: 'https://voltnaira.vercel.app/contact', lastModified: new Date() },
    { url: 'https://voltnaira.vercel.app/blog', lastModified: new Date() },
    { url: 'https://voltnaira.vercel.app/terms', lastModified: new Date() },
    { url: 'https://voltnaira.vercel.app/privacy', lastModified: new Date() },
  ];
}

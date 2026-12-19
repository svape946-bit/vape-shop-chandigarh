import { MetadataRoute } from 'next';
import { PRODUCTS, CATEGORIES } from '@/data/mockData';
import { LOCAL_HUBS, BLOG_POSTS, getAllBrandEntries } from '@/data/seoData';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.vapeshoppchandigarh.com';
  const currentDate = new Date('2026-12-07T00:00:00.000Z');

  // Main Homepage, All Products Catalog, Blog Index & HTML Sitemap
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/sitemap`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.80,
    },
  ];

  // Category SEO Landing Pages
  const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.map((cat) => ({
    url: `${baseUrl}/category/${cat.slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 0.90,
  }));

  // Brand SEO Landing Pages
  const brandRoutes: MetadataRoute.Sitemap = getAllBrandEntries(PRODUCTS).map((b) => ({
    url: `${baseUrl}/brand/${b.slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 0.88,
  }));

  // Local Area SEO Hubs (Chandigarh, Mohali, Panchkula, Zirakpur)
  const deliveryRoutes: MetadataRoute.Sitemap = LOCAL_HUBS.map((hub) => ({
    url: `${baseUrl}/delivery/${hub.slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 0.90,
  }));

  // Dynamic Product Pages for Google Indexing (All 72 Products)
  const productRoutes: MetadataRoute.Sitemap = PRODUCTS.map((product) => ({
    url: `${baseUrl}/product/${product.slug}`,
    lastModified: currentDate,
    changeFrequency: 'daily',
    priority: 0.85,
  }));

  // Informational Blog Guide Routes
  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: currentDate,
    changeFrequency: 'monthly',
    priority: 0.80,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...brandRoutes,
    ...deliveryRoutes,
    ...productRoutes,
    ...blogRoutes,
  ];
}

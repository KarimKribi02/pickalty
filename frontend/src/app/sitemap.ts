import { MetadataRoute } from 'next';
import { api } from './lib/api';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://moltrottinette.ma').replace(/\/$/, '');

  // 1. Static Routes
  const staticRoutes = [
    '',
    '/produits',
    '/marques',
    '/about',
    '/contact',
    '/track-order',
    '/wishlist',
    '/faqs',
    '/livraison',
    '/retours',
    '/confidentialite',
    '/conditions-generales',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // 2. Dynamic Products
  let productRoutes: any[] = [];
  try {
    const products = await api.getProducts({ limit: 1000 });
    productRoutes = products.data.map((product: any) => ({
      url: `${baseUrl}/produits/${product.slug || product.id}`,
      lastModified: new Date(product.updatedAt || new Date()),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));
  } catch (error) {
    console.error('Sitemap: Failed to fetch products', error);
  }

  // 3. Dynamic Categories
  let categoryRoutes: any[] = [];
  try {
    const categories = await api.getCategories();
    categoryRoutes = categories.map((cat: any) => ({
      url: `${baseUrl}/produits?categoryId=${cat.id}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }));
  } catch (error) {
    console.error('Sitemap: Failed to fetch categories', error);
  }

  return [...staticRoutes, ...productRoutes, ...categoryRoutes];
}

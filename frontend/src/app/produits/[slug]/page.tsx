import { Metadata } from 'next';
import { api } from '../../lib/api';
import ProductDetailsClient from './ProductDetailsClient';
import { redirect } from 'next/navigation';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  
  // If numeric, it might be an ID, try to get the real slug
  let productSlug = slug;
  if (/^\d+$/.test(slug)) {
    try {
      const product = await api.getProductById(slug);
      if (product && product.slug) {
        productSlug = product.slug;
      }
    } catch (e) {}
  }

  try {
    const product = await api.getProductBySlug(productSlug);
    if (!product) return { title: 'Produit non trouvé' };

    return {
      title: `${product.name} | MOL Trottinettes`,
      description: product.description?.replace(/<[^>]*>?/gm, '').slice(0, 160) || `Découvrez ${product.name} chez MOL Trottinettes.`,
      alternates: {
        canonical: `/produits/${product.slug}`,
      },
      openGraph: {
        title: product.name,
        description: product.description?.replace(/<[^>]*>?/gm, '').slice(0, 160),
        images: product.imageUrl ? [product.imageUrl] : [],
      }
    };
  } catch (e) {
    return { title: 'Produit' };
  }
}

export default async function Page({ params }: Props) {
  const { slug } = await params;

  // Handle old ID-based URLs
  if (/^\d+$/.test(slug)) {
    try {
      const product = await api.getProductById(slug);
      if (product && product.slug) {
        redirect(`/produits/${product.slug}`);
      }
    } catch (e) {
      // Fallback to let client try slug-based fetch if ID fetch fails
    }
  }

  return <ProductDetailsClient slug={slug} />;
}

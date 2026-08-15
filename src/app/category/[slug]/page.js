import { getCategoryBySlug } from '@/data/categories';
import { getProductsByCategory } from '@/data/products';
import CategoryClientView from '@/components/CategoryClientView/CategoryClientView';
import { notFound } from 'next/navigation';
import { fetchProducts } from '@/lib/api';

export default async function CategoryPage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  // Fetch db products for this category
  const dbProducts = await fetchProducts(`?category=${slug}`);

  // Merge with static products
  const staticProducts = getProductsByCategory(slug);
  const allProducts = [...dbProducts];
  staticProducts.forEach(p => {
    if (!allProducts.some(db => db.slug === p.slug || db.id === p.id)) {
      allProducts.push(p);
    }
  });

  return <CategoryClientView category={category} initialProducts={allProducts} />;
}

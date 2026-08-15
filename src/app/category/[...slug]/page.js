import { getCategoryBySlug } from '@/data/categories';
import { getProductsByCategory } from '@/data/products';
import CategoryClientView from '@/components/CategoryClientView/CategoryClientView';
import { notFound } from 'next/navigation';
import { fetchProducts } from '@/lib/api';

export default async function CategoryPage({ params }) {
  const resolvedParams = await params;
  const rawParams = resolvedParams?.slug || [];
  const normalizedParams = rawParams.map(s => decodeURIComponent(s).toLowerCase().replace(/ /g, '-'));
  
  const [catSlug, subSlug, itemSlug] = normalizedParams;
  const category = getCategoryBySlug(itemSlug || subSlug || catSlug);

  if (!category) {
    notFound();
  }

  // Determine leaf slug to query
  const leafSlug = itemSlug || subSlug || catSlug;
  const dbProducts = await fetchProducts(`?category=${leafSlug}`);

  // Merge with static products
  const staticProducts = getProductsByCategory(catSlug, subSlug, itemSlug);
  const allProducts = [...dbProducts];
  staticProducts.forEach(p => {
    if (!allProducts.some(db => db.slug === p.slug || db.id === p.id)) {
      allProducts.push(p);
    }
  });

  return <CategoryClientView category={category} initialProducts={allProducts} />;
}

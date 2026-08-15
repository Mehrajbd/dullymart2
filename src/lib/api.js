const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export async function fetchProducts(queryParams = '') {
  try {
    const res = await fetch(`${API_URL}/products/${queryParams}`, {
      cache: 'no-store' // Always fetch fresh — no caching, live product list
    }).catch(() => null);

    if (!res || !res.ok) return [];
    return await res.json().catch(() => []);
  } catch (error) {
    return [];
  }
}

export async function fetchCategories() {
  try {
    const res = await fetch(`${API_URL}/categories/`, {
      next: { revalidate: 3600 }
    }).catch(() => null);

    if (!res || !res.ok) return [];
    return await res.json().catch(() => []);
  } catch (error) {
    return [];
  }
}

export async function fetchProductBySlug(slug) {
  if (!slug) return null;
  try {
    const res = await fetch(`${API_URL}/products/?slug=${slug}`, {
      cache: 'no-store'
    }).catch(() => null);

    if (!res || !res.ok) return null;
    const data = await res.json().catch(() => null);
    if (!data) return null;
    return data.results ? data.results[0] : (Array.isArray(data) ? data[0] : data);
  } catch (error) {
    return null;
  }
}

export async function createProduct(formData) {
  try {
    const res = await fetch(`${API_URL}/products/`, {
      method: 'POST',
      body: formData // Let the browser set the Content-Type header with the boundary
    });
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Failed to create product: ${errText}`);
    }
    return res.json();
  } catch (error) {
    console.error('Create error:', error);
    throw error;
  }
}

export async function updateProduct(id, formData) {
  try {
    const res = await fetch(`${API_URL}/products/${id}/`, {
      method: 'PUT',
      body: formData
    });
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Failed to update product: ${errText}`);
    }
    return res.json();
  } catch (error) {
    console.error('Update error:', error);
    throw error;
  }
}

export async function deleteProduct(id) {
  try {
    const res = await fetch(`${API_URL}/products/${id}/`, {
      method: 'DELETE'
    });
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Failed to delete product: ${errText}`);
    }
    return true;
  } catch (error) {
    console.error('Delete error:', error);
    throw error;
  }
}

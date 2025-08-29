const BASE = "https://dummyjson.com";

export async function fetchProducts(limit = 30) {
  const res = await fetch(`${BASE}/products?limit=${limit}`);
  if (!res.ok) throw new Error("Failed to fetch products");
  const data = await res.json();
  return data.products || [];
}

export async function fetchProductById(id) {
  const res = await fetch(`${BASE}/products/${id}`);
  if (!res.ok) throw new Error("Failed to fetch product");
  return res.json();
}
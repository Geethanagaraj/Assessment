import React, { useEffect, useState } from "react";
import { fetchProducts, fetchProductById } from "./api/Products";
import ProductCard from "./components/ProductCard";

export default function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | loading | error
  const [route, setRoute] = useState({ name: "home" });

  useEffect(() => {
    const load = async () => {
      setStatus("loading");
      try {
        const data = await fetchProducts(30); // show first 30 items
        setProducts(data);
        setStatus("idle");
      } catch (e) {
        console.error(e);
        setStatus("error");
      }
    };
    load();
  }, []);

  // Minimal hash router
  useEffect(() => {
    const parseHash = () => {
      const hash = window.location.hash.slice(1); // remove '#'
      const parts = hash.split('/').filter(Boolean);
      if (parts[0] === 'product' && parts[1]) {
        setRoute({ name: 'product', id: parts[1] });
      } else {
        setRoute({ name: 'home' });
      }
    };
    window.addEventListener('hashchange', parseHash);
    parseHash();
    return () => window.removeEventListener('hashchange', parseHash);
  }, []);

  if (route.name === 'product') {
    return <ProductDetails id={route.id} onBack={() => (window.location.hash = '#/')} />;
  }

  return (
    <div className="page">
      <header className="header">
        <h1>Product Catalog</h1>
        <p>Discover amazing products</p>
      </header>

      {status === "loading" && <div className="center">Loading products…</div>}
      {status === "error" && (
        <div className="center error">
          Couldn't load products. Please try again.
        </div>
      )}

      {status === "idle" && (
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}

function ProductDetails({ id, onBack }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (e) {
        setError(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <div className="center">Loading…</div>;
  if (error || !product) return <div className="center error">Failed to load.</div>;

  return (
    <div className="page">
      {/* 🔹 Back to Home link at top-left */}
      <div style={{ margin: "20px 0", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }} onClick={onBack}>
        <span style={{ fontSize: "20px" }}>←</span>
        <span style={{ fontWeight: "500", fontSize: "16px" }}>Back to Home</span>
      </div>

      <div style={{
        maxWidth: 1150,
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1.1fr 1fr',
        gap: 40
      }}>
        <img
          className="thumb"
          style={{ height: 460, background: '#f7fbff' }}
          src={product.thumbnail}
          alt={product.title}
        />
        <div>
          <h1 style={{ marginTop: 0 }}>{product.title}</h1>
          <div className="brand" style={{ marginBottom: 8 }}>{product.brand}</div>
          <div style={{ color: '#f59e0b', marginBottom: 10 }}>
            ★★★★★ <span style={{ color: '#6b7280' }}>({product.rating?.toFixed?.(2) || product.rating}/5)</span>
          </div>
          <p className="desc" style={{ marginBottom: 20 }}>{product.description}</p>

          <div className="priceRow" style={{ marginTop: 8 }}>
            <span className="price">${product.price.toFixed(2)}</span>
            {typeof product.discountPercentage === 'number' && (
              <span className="discount">-{product.discountPercentage.toFixed(2)}%</span>
            )}
          </div>

          <h3 style={{ marginTop: 28 }}>Product Details</h3>
          <div className="detailsGrid">
            <div className="infoBox"><div className="label">Category</div><div className="value">{product.category}</div></div>
            <div className="infoBox"><div className="label">Stock</div><div className="value">{product.stock} available</div></div>
            <div className="infoBox"><div className="label">SKU</div><div className="value">{product.sku || `${product.category?.slice(0,3)?.toUpperCase?.() || 'SKU'}-${product.brand?.slice(0,3)?.toUpperCase?.()}-${String(product.id).padStart(3,'0')}`}</div></div>
            <div className="infoBox"><div className="label">Weight</div><div className="value">{product.weight ? `${product.weight}g` : '—'}</div></div>
          </div>

          {Array.isArray(product.tags) && product.tags.length > 0 && (
            <div style={{ marginTop: 16 }}>
              {product.tags.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}




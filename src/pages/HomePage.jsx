import ProductCard from "../components/ProductCard";
import { useEffect, useState } from "react";

export default function HomePage() {
  // Trin 1: env variabler
  const URL = import.meta.env.VITE_SUPABASE_URL;
  const APIKEY = import.meta.env.VITE_SUPABASE_APIKEY;

  // Trin 2: state
  const [products, setProducts] = useState([]);

  // Trin 3: fetch i useEffect
  useEffect(() => {
    async function loadProducts() {
      const response = await fetch(URL, {
        headers: {
          apikey: APIKEY,
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      setProducts(data);
    }
    loadProducts();
  }, []);

  return (
    <main className="app">
      <h1 className="page-title">All Products</h1>

      <section className="product-list">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </main>
  );
}

import { useParams, useNavigate } from "react-router";
import ProductForm from "../components/ProductForm";
import { useEffect, useState } from "react";

const URL = import.meta.env.VITE_SUPABASE_URL;
const APIKEY = import.meta.env.VITE_SUPABASE_APIKEY;

export default function UpdatePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);

  // Bruger GET metoden til at få vist det aktuelle produkt
  useEffect(() => {
    async function fetchProduct() {
      const response = await fetch(`${URL}?id=eq.${id}`, {
        headers: {
          apikey: APIKEY,
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();
      setProduct(data[0]);
    }

    fetchProduct();
  }, [id]);

  async function handleSubmit(productData) {
    await fetch(`${URL}?id=eq.${id}`, {
      method: "PATCH",
      headers: {
        apikey: APIKEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(productData),
    });
    navigate(`/products/${id}`);
  }

  return (
    <main className="app">
      <h1 className="page-title">Update Product</h1>
      <p className="status-msg">
        TODO (Trin 4): Implementer GET til prefill af form data.
      </p>
      <ProductForm onSubmit={handleSubmit} productToUpdate={product} />
    </main>
  );
}

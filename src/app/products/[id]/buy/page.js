"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

export default function BuyProduct() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((res) => res.json())
      .then(setProduct);
  }, [id]);

  const handleBuy = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (quantity < 1 || quantity > product.stock) {
      setError("Cantidad inválida.");
      return;
    }

    // Actualizar stock vía PATCH
    const res = await fetch(`/api/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quantity }),
    });

    if (res.ok) {
      setSuccess("¡Compra realizada con éxito!");
      setProduct({ ...product, stock: product.stock - quantity });
      setTimeout(() => router.push("/products"), 1500);
    } else {
      setError("No se pudo procesar la compra.");
    }
  };

  if (!product) return <p>Cargando producto...</p>;

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Comprar {product.name}</h1>
      <p>Stock disponible: <strong>{product.stock}</strong></p>
      <form onSubmit={handleBuy} className="space-y-4 mt-4">
        <label className="block">
          Cantidad a comprar:
          <input
            type="number"
            min="1"
            max={product.stock}
            value={quantity}
            onChange={e => setQuantity(Number(e.target.value))}
            className="w-full border p-2 rounded mt-1"
            required
          />
        </label>
        <button
          type="submit"
          className="bg-teal-600 text-white px-6 py-2 rounded hover:bg-teal-700"
        >
          Comprar producto
        </button>
      </form>
      {error && <p className="text-red-600 mt-4">{error}</p>}
      {success && <p className="text-green-600 mt-4">{success}</p>}
    </div>
  );
}

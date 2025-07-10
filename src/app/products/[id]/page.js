"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from 'next/link';

export default function ProductDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Producto no encontrado");
        return res.json();
      })
      .then(setProduct)
      .catch(() => router.push("/products")); // Redirige si no existe
  }, [id, router]);

  if (!product) return <p>Cargando producto...</p>;

  return (
    <div className="p-6 max-w-xl mx-auto border rounded mt-10">
      <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
      <p className="mb-4">{product.description}</p>
      <p className="mb-6 font-bold text-xl">${product.price}</p>
      <Link href={`/products/${product.id}/buy`}>
        <button
            className="bg-teal-500 text-white px-4 py-1 rounded hover:bg-teal-700"
        >
            Comprar
        </button>
      </Link>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="p-4 text-gray-700">Cargando productos...</p>;

  return (
    <div className="p-6">
      {/* Contenedor flex para título y botón */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-center md:text-left">Catálogo de Productos</h1>
        <Link href="/products/new">
          <button className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700 transition">
            Agregar producto
          </button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="border rounded p-4 shadow bg-white flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-semibold mb-2 text-gray-900">{product.name}</h2>
              <p className="mb-2 text-gray-700">{product.description}</p>
              <p className="mb-2 font-bold text-green-700">${product.price}</p>
              <p className="mb-1 text-gray-800">
                <strong>Categoría:</strong> {product.category}
              </p>
              <p className="mb-4 text-gray-800">
                <strong>Stock disponible:</strong> {product.stock}
              </p>
            </div>
            <div className="flex justify-between items-center">
              <Link
                href={`/products/${product.id}`}
                className="bg-teal-500 text-white px-4 py-1 rounded hover:bg-teal-700"
              >
                Ver detalles
              </Link>
              <Link href={`/products/${product.id}/buy`}>
                <button
                    className="bg-teal-500 text-white px-4 py-1 rounded hover:bg-teal-700"
                >
                    Comprar
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

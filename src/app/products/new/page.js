"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiTag, FiFileText, FiDollarSign, FiList, FiPackage } from "react-icons/fi";

export default function NewProduct() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", description: "", price: "" });
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Error al crear producto");
      router.push("/products");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-6 text-teal-500 text-center">Nuevo Producto</h1>
      {error && <p className="text-red-600 mb-4">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="flex items-center space-x-2">
          <FiTag className="text-teal-500" size={20} />
          <span className="font-semibold">Nombre</span>
        </label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Nombre"
          required
          className="w-full border p-2 rounded"
        />
        <label className="flex items-center space-x-2">
          <FiFileText className="text-teal-500" size={20} />
          <span className="font-semibold">Descripción</span>
        </label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Descripción"
          required
          className="w-full border p-2 rounded"
          rows={4}
        />
        <label className="flex items-center space-x-2">
          <FiDollarSign className="text-teal-500" size={20} />
          <span className="font-semibold">Precio</span>
        </label>
        <input
          name="price"
          type="number"
          value={form.price}
          onChange={handleChange}
          placeholder="Precio"
          required
          className="w-full border p-2 rounded"
          min="0"
          step="0.01"
        />
        <label className="flex items-center space-x-2">
          <FiList className="text-teal-500" size={20} />
          <span className="font-semibold">Categoría</span>
        </label>
        <input
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="Categoría"
          required
          className="w-full border p-2 rounded"
        />
        <label className="flex items-center space-x-2">
          <FiPackage className="text-teal-500" size={20} />
          <span className="font-semibold">Stock</span>
        </label>
        <input
          name="stock"
          type="number"
          value={form.stock}
          onChange={handleChange}
          placeholder="Stock"
          required
          className="w-full border p-2 rounded"
          min="0"
        />
  
        <button
          type="submit"
          className="bg-teal-600 text-white px-6 py-2 rounded hover:bg-teal-700"
        >
          Crear producto
        </button>
      </form>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import Card from "@/components/card/card";

export default function ListadoUsuarios() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    const data = localStorage.getItem("registrosCampesinos");
    if (data) {
      try {
        const parsed = JSON.parse(data);
        setUsuarios(parsed);
      } catch (error) {
        console.error("Error al parsear usuarios desde localStorage:", error);
      }
    }
  }, []);

  return (
    <main className="min-h-screen bg-white-50 p-6">
      <h1 className="text-3xl font-bold text-black-800 mb-8 text-center">
        Listado de Usuarios y sus Productos
      </h1>
      <div className="max-w-4xl mx-auto space-y-6">
        {usuarios.length === 0 ? (
          <p className="text-center text-black-600">No hay usuarios registrados.</p>
        ) : (
          usuarios.map((usuario, usuarioIndex) => (
            <Card key={usuarioIndex}>
              <h2 className="text-xl font-semibold text-black-900">{usuario.nombre}</h2>
              <p className="text-teal-500 mb-3">{usuario.email}</p>
              {usuario.productos && usuario.productos.length > 0 ? (
                <ul className="list-disc list-inside text-green-800">
                  {usuario.productos.map((producto, productoIndex) => (
                    <li key={productoIndex}>{producto.nombre}</li>
                  ))}
                </ul>
              ) : (
                <p className="italic text-gray-600">No tiene productos registrados.</p>
              )}
            </Card>
          ))
        )}
      </div>
    </main>
  );
}

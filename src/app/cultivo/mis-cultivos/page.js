"use client";

import { useEffect, useState } from "react";
import CultivoCard from "@/components/CultivoCard";

export default function MisCultivos() {
  const [cultivos, setCultivos] = useState([]);

  useEffect(() => {
    const registrosCampesinos = JSON.parse(localStorage.getItem("registrosCampesinos") || "[]");
    const emailActivo = localStorage.getItem("usuarioActivoEmail");

    if (!emailActivo) {
      setCultivos([]);
      return;
    }

    const usuarioActivo = registrosCampesinos.find((u) => u.email === emailActivo);

    if (!usuarioActivo) {
      setCultivos([]);
      return;
    }

    const cultivosGuardados = JSON.parse(localStorage.getItem("cultivos") || "[]");

    const misCultivos = cultivosGuardados.filter((cultivo) => cultivo.userEmail === emailActivo);

    setCultivos(misCultivos);
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Mis cultivos</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cultivos.length === 0 ? (
          <p>No tienes cultivos registrados.</p>
        ) : (
          cultivos.map((cultivo) => <CultivoCard key={cultivo.id} cultivo={cultivo} />)
        )}
      </div>
    </div>
  );
}

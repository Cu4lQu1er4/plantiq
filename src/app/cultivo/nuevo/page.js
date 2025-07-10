"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSeedling,
  faLeaf,
  faCalendarAlt,
  faMapMarkerAlt,
  faClipboard,
  faTractor,
} from "@fortawesome/free-solid-svg-icons";

export default function NuevoCultivo() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({
    nombre: "",
    tipo: "",
    fechaSiembra: "",
    ubicacion: "",
    observaciones: "",
  });

  useEffect(() => {
    const registrosCampesinos = JSON.parse(localStorage.getItem("registrosCampesinos") || "[]");
    const emailActivo = localStorage.getItem("usuarioActivoEmail");

    if (!emailActivo) {
      router.push("/usuario/login");
      return;
    }

    const usuarioActivo = registrosCampesinos.find((u) => u.email === emailActivo);

    if (!usuarioActivo) {
      router.push("/usuario/login");
      return;
    }

    setUser(usuarioActivo);
  }, [router]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user || !user.email) {
      return;
    }

    const cultivosGuardados = JSON.parse(localStorage.getItem("cultivos") || "[]");

    const nuevoCultivo = {
      ...form,
      id: Date.now(),
      userEmail: user.email,
    };

    const cultivosActualizados = [...cultivosGuardados, nuevoCultivo];
    localStorage.setItem("cultivos", JSON.stringify(cultivosActualizados));

    router.push("/cultivo/mis-cultivos");
  };

  if (!user) {
    return null;
  }

  return (
    <div className="p-8 max-w-xl mx-auto bg-white shadow rounded my-8">
      <h1 className="text-2xl font-bold mb-6 text-center">Registrar nuevo cultivo</h1>
      <form onSubmit={handleSubmit}>

        <div className="mb-4">
          <label className="flex items-center gap-2 font-semibold mb-1">
            <FontAwesomeIcon icon={faLeaf} className="text-teal-500" width={20} height={20} />
            Nombre del cultivo
          </label>
          <input
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            placeholder="Ej. Maíz"
            className="w-full border p-2 rounded pl-3"
            required
          />
        </div>

        <div className="mb-4">
          <label className="flex items-center gap-2 font-semibold mb-1">
            <FontAwesomeIcon icon={faSeedling} className="text-teal-500" width={20} height={20} />
            Tipo de cultivo
          </label>
          <input
            name="tipo"
            value={form.tipo}
            onChange={handleChange}
            placeholder="Ej. Grano, Hortaliza..."
            className="w-full border p-2 rounded pl-3"
            required
          />
        </div>

        <div className="mb-4">
          <label className="flex items-center gap-2 font-semibold mb-1">
            <FontAwesomeIcon icon={faCalendarAlt} className="text-teal-500" width={20} height={20} />
            Fecha de siembra
          </label>
          <input
            name="fechaSiembra"
            type="date"
            value={form.fechaSiembra}
            onChange={handleChange}
            className="w-full border p-2 rounded pl-3"
            required
          />
        </div>

        <div className="mb-4">
          <label className="flex items-center gap-2 font-semibold mb-1">
            <FontAwesomeIcon icon={faMapMarkerAlt} className="text-teal-500" width={20} height={20} />
            Ubicación
          </label>
          <input
            name="ubicacion"
            value={form.ubicacion}
            onChange={handleChange}
            placeholder="Ej. Cundinamarca"
            className="w-full border p-2 rounded pl-3"
            required
          />
        </div>

        <div className="mb-6">
          <label className="flex items-center gap-2 font-semibold mb-1">
            <FontAwesomeIcon icon={faClipboard} className="text-teal-500" width={20} height={20} />
            Observaciones
          </label>
          <textarea
            name="observaciones"
            value={form.observaciones}
            onChange={handleChange}
            placeholder="Notas adicionales..."
            className="w-full border p-2 rounded pl-3 h-24 resize-none"
          />
        </div>

        <button
          type="submit"
          className="bg-teal-500 text-white px-4 py-2 rounded hover:bg-teal-700 w-full"
        >
          <FontAwesomeIcon icon={faTractor} className="mr-2" />
          Guardar cultivo
        </button>
      </form>
    </div>
  );
}

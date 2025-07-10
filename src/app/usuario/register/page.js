"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FaUser, FaEnvelope, FaLock, FaSeedling, FaCheckCircle } from "react-icons/fa";
import Button from "../../../components/button/button";

export default function RegistroCampesinoForm() {
  const router = useRouter();
  const [form, setForm] = useState({ nombre: "", email: "", password: "" });
  const [success, setSuccess] = useState(false);
  const [registros, setRegistros] = useState([]);

  useEffect(() => {
    const registrosGuardados = localStorage.getItem("registrosCampesinos");
    if (registrosGuardados) {
      setRegistros(JSON.parse(registrosGuardados));
    }
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (registros.some(u => u.email === form.email)) {
      alert("El correo ya está registrado.");
      return;
    }

    const nuevosRegistros = [...registros, form];

    setRegistros(nuevosRegistros);
    localStorage.setItem("registrosCampesinos", JSON.stringify(nuevosRegistros));

    setForm({ nombre: "", email: "", password: "" });

    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
      router.push("/usuario/login");
    }, 1000);
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-2">
        <label className="flex items-center gap-2 font-semibold text-black">
          <FaUser className="text-teal-500" />
          Nombre completo
        </label>
        <input
          name="nombre"
          type="text"
          value={form.nombre}
          onChange={handleChange}
          className="border rounded px-3 py-2 text-black focus:outline-none focus:ring-2 focus:ring-teal-400"
          placeholder="Ej: Juan Pérez"
          required
        />
      </div>
      <div className="flex flex-col gap-2">
        <label className="flex items-center gap-2 font-semibold text-black">
          <FaEnvelope className="text-teal-500" />
          Correo electrónico
        </label>
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          className="border rounded px-3 py-2 text-black focus:outline-none focus:ring-2 focus:ring-teal-400"
          placeholder="Ej: juan@email.com"
          required
        />
      </div>
      <div className="flex flex-col gap-2">
        <label className="flex items-center gap-2 font-semibold text-black">
          <FaLock className="text-teal-500" />
          Contraseña
        </label>
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          className="border rounded px-3 py-2 text-black focus:outline-none focus:ring-2 focus:ring-teal-400"
          required
        />
      </div>
      <Button>
        <FaSeedling />
        Registrarse
      </Button>
      {success && (
        <div className="flex items-center gap-2 text-black bg-teal-500 p-3 rounded mt-2 transition">
          <FaCheckCircle />
          ¡Registro exitoso!
        </div>
      )}
    </form>
  );
}

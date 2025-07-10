"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaEnvelope, FaLock, FaCheckCircle } from "react-icons/fa";
import Card from "@/components/card/card";
import Button from "@/components/button/button";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.email === "" || form.password === "") {
      setError("Por favor completa todos los campos");
      return;
    }

    // Buscar usuario en registrosCampesinos
    const registrosCampesinos = JSON.parse(localStorage.getItem("registrosCampesinos") || "[]");
    const usuario = registrosCampesinos.find(
      (u) => u.email === form.email && u.password === form.password
    );

    if (!usuario) {
      setError("Correo o contraseña incorrectos");
      return;
    }

    login(usuario.email); // Actualiza estado y localStorage

    setSuccess(true);
    setError("");

    setTimeout(() => {
      router.push("/");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white-50 flex items-center justify-center p-4">
      <Card>
        <h2 className="text-2xl font-bold mb-6 text-center text-teal-800">Iniciar Sesión</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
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
              placeholder="tu@email.com"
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
          {error && <p className="text-red-600">{error}</p>}
          {success && (
            <p className="flex items-center gap-2 text-teal-700 bg-teal-100 p-3 rounded">
              <FaCheckCircle />
              Inicio de sesión exitoso. Redirigiendo...
            </p>
          )}
          <Button type="submit">
            <FaCheckCircle />
            Entrar
          </Button>
        </form>
      </Card>
    </div>
  );
}

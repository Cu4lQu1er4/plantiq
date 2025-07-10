"use client";

import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <nav className="bg-teal-700 flex justify-between items-center px-10 py-5 border">
      {!isAuthenticated ? (
        <>
          <Image
            src="/imagen_2025-07-09_004709346-removebg-preview.png"
            alt="Logo"
            width={150}
            height={30}
          />
          <div className="flex space-x-4 justify-end text-white text-center">
            <Link className="font-bold hover:opacity-75" href={"/usuario/dashboard1"}>
              <button className="btn">Registrarse</button>
            </Link>
            <Link className="font-bold hover:opacity-75" href={"/usuario/login"}>
              <button className="btn">Iniciar sesión</button>
            </Link>
          </div>
        </>
      ) : (
        <>
          <Image
            src="/imagen_2025-07-09_004709346-removebg-preview.png"
            alt="Logo"
            width={150}
            height={30}
          />
          <div className="flex space-x-4 justify-end text-white text-center">
            <Link className="font-bold hover:opacity-75" href={"/"}>
              Inicio
            </Link>
            <Link className="font-bold opacity-75 hover:opacity-100" href={"/usuario/usuarios"}>
              Usuarios
            </Link>
            <Link className="font-bold opacity-60 hover:opacity-75" href={"/cultivo/nuevo"}>
              Cultivos
            </Link>
            <Link className="font-bold opacity-45 hover:opacity-60" href={"/products"}>
              Tienda
            </Link>
            <button
              onClick={handleLogout}
              className="font-bold opacity-75 hover:opacity-100 text-white px-3 py-1 rounded"
            >
              Cerrar sesión
            </button>
          </div>
        </>
      )}
    </nav>
  );
}

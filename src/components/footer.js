import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
    return (
        <footer className="border">
            <div className="bg-amber-100 text-teal-700 p-5 flex justify-center gap-4 items-center">
                {/* Contenedor con flex para poner logo + ícono en una fila */}
                <div className="">
                    <Image
                        className="rounded-sm"
                        src="/plantiq.png"
                        alt="Logo"
                        width={150}
                        height={30}
                    />
                </div>
                <div>
                    <h1 className="text-xl">2025 &copy; PLANTIQ. Todos los derechos reservados</h1>
                </div>
            </div>
        </footer>
    );
}
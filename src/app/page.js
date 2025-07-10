import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faTractor } from '@fortawesome/free-solid-svg-icons'

export default function Home() {
    return (
        <>
            {/* Hero Section */}
            <section
                className="h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center px-4 md:px-8 text-white shadow-2xl mb-10"
                style={{ backgroundImage: "url('/mejorar-productividad-cultivos.jpg')" }}
            >
                <div className="bg-black bg-opacity-75 p-6 md:p-10 rounded-xl max-w-2xl text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">PLANTIQ</h1>
                    <p className="text-base md:text-lg mb-6">
                        ¿Qué esperas para empezar a mejorar tu productividad con PLANTIQ?<br /><br />
                        La plataforma donde, recibirás recomendaciones, ideas hasta podrás comprar y vender productos.
                    </p>
                </div>
            </section>

            {/* Servicios */}
            <section id="servicios" className="px-4 md:px-10">
                <div className="mx-auto max-w-screen-md rounded-t-lg border-x-2 border-x-teal-600 border-t-2 border-t-teal-600 text-4xl text-center">
                    <h1 className="text-teal-700 font-bold">Servicios</h1>
                </div>
                <div className="flex flex-col md:flex-row justify-center items-center md:mx-20 lg:mx-60 my-10 gap-10">
                    {/* Card 1 */}
                    <div className="max-w-xs w-full bg-white rounded-2xl shadow-md overflow-hidden">
                        <Image src="/fertilizanteswebp.jpg" alt="Imagen" className="mt-10 mx-auto rounded-full" width={200} height={200} />
                        <div className="p-4 text-center">
                            <h2 className="text-xl font-semibold mb-2">Recomendaciones</h2>
                            <p className="text-gray-600 mb-4">Recomedamos qué cultivos son más factibles para plantar.</p>
                            <a href="/usuario/login" className="inline-block bg-teal-500 text-white px-4 py-2 rounded hover:bg-teal-700 transition">Ver más</a>
                        </div>
                    </div>
                    {/* Card 2 */}
                    <div className="max-w-xs w-full bg-white rounded-2xl shadow-md overflow-hidden">
                        <Image src="/venta-verduras.jpg.jpg" alt="Imagen" className="mt-10 mx-auto rounded-full" width={200} height={200} />
                        <div className="p-4 text-center">
                            <h2 className="text-xl font-semibold mb-2">Compra y venta</h2>
                            <p className="text-gray-600 mb-4">Se ofrece a los usuarios un apartado de compra y venta de productos.</p>
                            <a href="#" className="inline-block bg-teal-500 text-white px-4 py-2 rounded hover:bg-teal-700 transition">Ver más</a>
                        </div>
                    </div>
                    {/* Card 3 */}
                    <div className="max-w-xs w-full bg-white rounded-2xl shadow-md overflow-hidden">
                        <Image src="/images.jpg" alt="Imagen" className="mt-10 mx-auto rounded-full" width={200} height={200} />
                        <div className="p-4 text-center">
                            <h2 className="text-xl font-semibold mb-2">Información</h2>
                            <p className="text-gray-600 mb-4">Información de los cultivos según IA.</p>
                            <a href="#" className="inline-block bg-teal-500 text-white px-4 py-2 rounded hover:bg-teal-700 transition">Ver más</a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Acerca de nosotros */}
            <section className="flex justify-center items-center px-4 my-20">
                <div className="shadow-lg max-w-4xl w-full rounded-2xl bg-white p-6 md:p-10">
                    <div className="flex flex-col md:flex-row items-center gap-4 justify-center">
                        <div className="w-12 p-2 rounded-full bg-teal-500 flex items-center justify-center">
                            <FontAwesomeIcon icon={faTractor} className="fa-fw text-white" width={30} height={30} />
                        </div>
                        <h1 className="text-2xl md:text-3xl font-bold">Acerca de nosotros</h1>
                    </div>
                    <div className="mt-4 text-center md:text-left">
                        <p>
                            Nuestra página está diseñada para apoyar a los agricultores brindándoles recomendaciones inteligentes sobre qué cultivos 
                            pueden sembrar según las condiciones específicas de su terreno, clima y temporada. Estas sugerencias son generadas a través 
                            de un sistema de inteligencia artificial que analiza diferentes variables para ofrecer opciones óptimas y personalizadas. 
                            Además, la plataforma cuenta con un apartado dedicado a la compra y venta de insumos agrícolas y productos, 
                            facilitando así el acceso a recursos y promoviendo el comercio entre productores y consumidores del sector agropecuario.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contacto */}
            <section className="px-4">
                <div className="max-w-screen-xl mx-auto mb-20 bg-slate-100 flex flex-col lg:flex-row rounded gap-6 px-6 py-8">
                    {/* Contacto 1 */}
                    <div className="bg-white w-full lg:w-1/3 py-6 rounded px-4">
                        <div className="flex items-center justify-center mb-4">
                            <div className="w-11 h-11 flex items-center justify-center rounded-full bg-teal-500">
                                <FontAwesomeIcon icon={faEnvelope} className="fa-fw text-white" width={30} height={30} />
                            </div>
                        </div>
                        <h1 className="font-bold text-xl text-center">Información de contacto</h1>
                        <p className="mt-2 text-center text-sm">
                            📧 Correo electrónico: atencion@PLANTIQ.com <br /><br />
                            🌐 Sitio web: www.PLANTIQ.com <br /><br />
                            🕒 Horario de atención:<br />
                            Lunes a Viernes: 8:00 a.m. – 5:00 p.m.<br />
                            Sábados: 9:00 a.m. – 1:00 p.m.
                        </p>
                    </div>

                    {/* Contacto 2 */}
                    <div className="bg-white w-full lg:w-1/3 py-6 rounded px-4">
                        <h1 className="font-bold text-xl text-center">Contactos</h1>
                        <p className="mt-2 text-center text-sm">
                            📍 Dirección: PLANTIQ, Centro de PLANTIQ<br />
                            Kilómetro 2 Vía Principal, Zona Rural, Colombia <br /><br />
                            🌐 Sitio web: www.PLANTIQ.com <br /><br />
                            📞 Teléfono: +57 1 8000 91027
                        </p>
                    </div>

                    {/* Contacto 3 */}
                    <div className="bg-white w-full lg:w-1/3 py-6 rounded px-4">
                        <h1 className="font-bold text-xl text-center">Atención</h1>
                        <p className="mt-2 text-center text-sm">
                            🕒 Horario de atención:<br />
                            Lunes a Viernes: 8:00 a.m. – 5:00 p.m.<br />
                            Sábados: 9:00 a.m. – 1:00 p.m.
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}

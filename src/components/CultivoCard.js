export default function CultivoCard({ cultivo }) {
    return (
        <div className="border p-4 rounded shadow bg-white">
            <h3 className="text-lg font-bold mb-2">{cultivo.nombre}</h3>
            <p><strong>Tipo:</strong> {cultivo.tipo}</p>
            <p><strong>Siembra:</strong> {cultivo.fechaSiembra}</p>
            <p><strong>Ubicación:</strong> {cultivo.ubicacion}</p>
            <p><strong>Observaciones:</strong> {cultivo.observaciones}</p>
        </div>
    );
}
const STORAGE_KEY = "cultivos_db";

function getCultivos() {
    if (typeof window === "undefined") return [];
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

function setCultivos(cultivos) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cultivos));
}

export function guardarCultivo(cultivo) {
    const cultivos = getCultivos();
    cultivos.push(cultivo);
    setCultivos(cultivos);
}

export function obtenerCultivosPorUsuario(userId) {
    const cultivos = getCultivos();
    return cultivos.filter(c => c.userId === userId);
}
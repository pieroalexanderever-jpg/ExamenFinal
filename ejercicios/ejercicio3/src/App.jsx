import { useEffect, useState } from "react";

const URL_API = "/api/search?country=Peru";

export default function App() {
  const [universidades, setUniversidades] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function consultar() {
      try {
        const respuesta = await fetch(URL_API);
        if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
        setUniversidades(await respuesta.json());
      } catch (e) {
        setError(`No se pudo consultar la API (${e.message}). Recargue para reintentar.`);
      } finally {
        setCargando(false);
      }
    }
    consultar();
  }, []);

  // Ignora mayúsculas y tildes al buscar
  const normalizar = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const filtradas = universidades.filter((u) =>
    normalizar(u.name).includes(normalizar(busqueda.trim()))
  );

  return (
    <main>
      <h1>Universidades del Perú</h1>
      <input
        type="search"
        placeholder="Buscar por nombre"
        aria-label="Buscar universidad"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {cargando && <p>Cargando...</p>}
      {error && <p className="error">{error}</p>}

      {!cargando && !error && (
        <>
          <p>{filtradas.length} resultados</p>
          <ul>
            {filtradas.map((u) => (
              <li key={`${u.name}-${u.domains[0]}`}>
                <strong>{u.name}</strong>
                <a href={u.web_pages[0]} target="_blank" rel="noreferrer">
                  {u.domains[0]}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}

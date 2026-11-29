import { useState, useEffect } from "react";
import { getArtistas, createArtista } from "./services/artistasService";
import {
  getPresentaciones,
  createPresentacion,
  deletePresentacion,
} from "./services/presentacionesService";
import { ArtistaForm } from "./components/ArtistaForm";
import { ArtistaList } from "./components/ArtistaList";
import { PresentacionForm } from "./components/PresentacionForm";
import { PresentacionList } from "./components/PresentacionList";
import "./App.css";

function App() {
  const [artistas, setArtistas] = useState([]);
  const [presentaciones, setPresentaciones] = useState([]);
  const [artistaSeleccionado, setArtistaSeleccionado] = useState("");
  const [mensaje, setMensaje] = useState({ texto: "", tipo: "" }); // tipo: 'exito' | 'error'
  const [cargando, setCargando] = useState(true);

  const mostrarNotificacion = (texto, tipo) => {
    setMensaje({ texto, tipo });
    setTimeout(() => {
      setMensaje({ texto: "", tipo: "" });
    }, 4000);
  };

  // Carga inicial de ambos recursos desde la API
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const [dataArtistas, dataPresentaciones] = await Promise.all([
          getArtistas(),
          getPresentaciones(),
        ]);
        setArtistas(dataArtistas);
        setPresentaciones(dataPresentaciones);
      } catch (error) {
        console.error(error);
        mostrarNotificacion(
          "Error al conectar con la API. Verifica que JSON Server esté encendido.",
          "error"
        );
      } finally {
        setCargando(false);
      }
    };

    cargarDatos();
  }, []);

  // Registrar nuevo artista (POST)
  const handleAgregarArtista = async (nuevoArtista) => {
    try {
      const artistaCreado = await createArtista(nuevoArtista);
      setArtistas((prev) => [...prev, artistaCreado]);
      mostrarNotificacion(
        `Artista "${artistaCreado.nombre}" registrado correctamente.`,
        "exito"
      );
      return true;
    } catch (error) {
      console.error(error);
      mostrarNotificacion("No se pudo registrar el artista.", "error");
      return false;
    }
  };

  // Registrar nueva presentación (POST)
  const handleAgregarPresentacion = async (nuevaPresentacion) => {
    try {
      const presCreada = await createPresentacion(nuevaPresentacion);
      setPresentaciones((prev) => [...prev, presCreada]);
      mostrarNotificacion("Presentación programada con éxito.", "exito");
      return true;
    } catch (error) {
      console.error(error);
      mostrarNotificacion("No se pudo registrar la presentación.", "error");
      return false;
    }
  };

  // Eliminar presentación (DELETE)
  const handleEliminarPresentacion = async (id) => {
    try {
      await deletePresentacion(id);
      setPresentaciones((prev) => prev.filter((p) => p.id !== id));
      mostrarNotificacion("Presentación eliminada correctamente.", "exito");
    } catch (error) {
      console.error(error);
      mostrarNotificacion("Error al eliminar la presentación.", "error");
    }
  };

  // Filtrar presentaciones si hay un artista seleccionado
  const presentacionesFiltradas = artistaSeleccionado
    ? presentaciones.filter(
        (p) => String(p.artistaId) === String(artistaSeleccionado)
      )
    : presentaciones;

  return (
    <div className="contenedor">
      <header className="header">
        <h1>Gestión de Festival Musical</h1>
        <p>Administración de Artistas y Presentaciones</p>
      </header>

      {/* Banner de retroalimentación (Éxito o Error) */}
      {mensaje.texto && (
        <div
          className={`notificacion ${
            mensaje.tipo === "exito" ? "notificacion-exito" : "notificacion-error"
          }`}
        >
          {mensaje.texto}
        </div>
      )}

      {cargando ? (
        <p className="cargando">Cargando datos del festival...</p>
      ) : (
        <main className="grid-principal">
          {/* Columna Izquierda: Artistas */}
          <section className="columna">
            <ArtistaForm onAgregarArtista={handleAgregarArtista} />
            <ArtistaList
              artistas={artistas}
              artistaSeleccionado={artistaSeleccionado}
              onSeleccionarArtista={setArtistaSeleccionado}
            />
          </section>

          {/* Columna Derecha: Presentaciones */}
          <section className="columna">
            <PresentacionForm
              artistas={artistas}
              onAgregarPresentacion={handleAgregarPresentacion}
            />
            <PresentacionList
              presentaciones={presentacionesFiltradas}
              artistas={artistas}
              artistaSeleccionado={artistaSeleccionado}
              onEliminarPresentacion={handleEliminarPresentacion}
            />
          </section>
        </main>
      )}
    </div>
  );
}

export default App;
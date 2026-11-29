import { useState } from "react";

export function PresentacionForm({ artistas, onAgregarPresentacion }) {
  const [artistaId, setArtistaId] = useState("");
  const [escenario, setEscenario] = useState("");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [errorLocal, setErrorLocal] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validación de campos obligatorios
    if (!artistaId || !escenario.trim() || !fecha || !hora) {
      setErrorLocal("Todos los campos de la presentación son obligatorios.");
      return;
    }

    setErrorLocal("");
    const exito = await onAgregarPresentacion({
      artistaId: String(artistaId),
      escenario: escenario.trim(),
      fecha,
      hora,
    });

    if (exito) {
      setArtistaId("");
      setEscenario("");
      setFecha("");
      setHora("");
    }
  };

  return (
    <div className="card">
      <h3>Programar Presentación</h3>
      {errorLocal && <p className="alerta-error">{errorLocal}</p>}

      <form onSubmit={handleSubmit}>
        <div className="campo">
          <label>Artista:</label>
          <select
            value={artistaId}
            onChange={(e) => setArtistaId(e.target.value)}
          >
            <option value="">-- Seleccione un artista --</option>
            {artistas.map((artista) => (
              <option key={artista.id} value={artista.id}>
                {artista.nombre} ({artista.pais})
              </option>
            ))}
          </select>
        </div>

        <div className="campo">
          <label>Escenario:</label>
          <input
            type="text"
            placeholder="Ej. Escenario Principal"
            value={escenario}
            onChange={(e) => setEscenario(e.target.value)}
          />
        </div>

        <div className="campo">
          <label>Fecha:</label>
          <input
            type="date"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
          />
        </div>

        <div className="campo">
          <label>Hora:</label>
          <input
            type="time"
            value={hora}
            onChange={(e) => setHora(e.target.value)}
          />
        </div>

        <button type="submit">Registrar Presentación</button>
      </form>
    </div>
  );
}
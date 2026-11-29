import { useState } from "react";

export function ArtistaForm({ onAgregarArtista }) {
  const [nombre, setNombre] = useState("");
  const [genero, setGenero] = useState("");
  const [pais, setPais] = useState("");
  const [errorLocal, setErrorLocal] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validación de campos obligatorios
    if (!nombre.trim() || !genero.trim() || !pais.trim()) {
      setErrorLocal("Todos los campos del artista son obligatorios.");
      return;
    }

    setErrorLocal("");
    const exito = await onAgregarArtista({
      nombre: nombre.trim(),
      genero: genero.trim(),
      pais: pais.trim(),
    });

    if (exito) {
      setNombre("");
      setGenero("");
      setPais("");
    }
  };

  return (
    <div className="card">
      <h3>Registrar Artista</h3>
      {errorLocal && <p className="alerta-error">{errorLocal}</p>}

      <form onSubmit={handleSubmit}>
        <div className="campo">
          <label>Nombre del Artista:</label>
          <input
            type="text"
            placeholder="Ej. Café Tacvba"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div className="campo">
          <label>Género Musical:</label>
          <input
            type="text"
            placeholder="Ej. Rock Alternativo"
            value={genero}
            onChange={(e) => setGenero(e.target.value)}
          />
        </div>

        <div className="campo">
          <label>País:</label>
          <input
            type="text"
            placeholder="Ej. México"
            value={pais}
            onChange={(e) => setPais(e.target.value)}
          />
        </div>

        <button type="submit">Guardar Artista</button>
      </form>
    </div>
  );
}
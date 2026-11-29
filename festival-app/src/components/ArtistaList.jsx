export function ArtistaList({ artistas, artistaSeleccionado, onSeleccionarArtista }) {
  return (
    <div className="card">
      <div className="card-header">
        <h3>Artistas Participantes ({artistas.length})</h3>
        {artistaSeleccionado && (
          <button
            className="btn-secundario"
            onClick={() => onSeleccionarArtista("")}
          >
            Mostrar todos
          </button>
        )}
      </div>

      {artistas.length === 0 ? (
        <p>No hay artistas registrados.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Género</th>
              <th>País</th>
              <th>Filtro</th>
            </tr>
          </thead>
          <tbody>
            {artistas.map((artista) => (
              <tr
                key={artista.id}
                className={artistaSeleccionado === artista.id ? "fila-activa" : ""}
              >
                <td><strong>{artista.nombre}</strong></td>
                <td>{artista.genero}</td>
                <td>{artista.pais}</td>
                <td>
                  <button
                    className="btn-filtro"
                    onClick={() => onSeleccionarArtista(artista.id)}
                  >
                    Ver shows
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
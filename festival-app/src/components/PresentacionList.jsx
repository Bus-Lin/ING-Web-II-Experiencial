export function PresentacionList({
  presentaciones,
  artistas,
  artistaSeleccionado,
  onEliminarPresentacion,
}) {
  // Función auxiliar para traducir artistaId al nombre real del artista
  const obtenerNombreArtista = (id) => {
    const encontrado = artistas.find((a) => String(a.id) === String(id));
    return encontrado ? encontrado.nombre : "Artista desconocido";
  };

  const tituloFiltro = artistaSeleccionado
    ? `Presentaciones de: ${obtenerNombreArtista(artistaSeleccionado)}`
    : "Todas las Presentaciones";

  return (
    <div className="card">
      <h3>{tituloFiltro} ({presentaciones.length})</h3>

      {presentaciones.length === 0 ? (
        <p>No hay presentaciones para mostrar.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Artista</th>
              <th>Escenario</th>
              <th>Fecha</th>
              <th>Hora</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {presentaciones.map((pres) => (
              <tr key={pres.id}>
                <td><strong>{obtenerNombreArtista(pres.artistaId)}</strong></td>
                <td>{pres.escenario}</td>
                <td>{pres.fecha}</td>
                <td>{pres.hora}</td>
                <td>
                  <button
                    className="btn-eliminar"
                    onClick={() => onEliminarPresentacion(pres.id)}
                  >
                    Eliminar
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
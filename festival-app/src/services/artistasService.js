const API_URL = "http://localhost:3001/artistas";

// GET: Obtener todos los artistas
export const getArtistas = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error al obtener artistas:", error);
    throw error;
  }
};

// POST: Registrar un nuevo artista
export const createArtista = async (nuevoArtista) => {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(nuevoArtista),
    });

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error al crear artista:", error);
    throw error;
  }
};
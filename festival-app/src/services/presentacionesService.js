const API_URL = "http://localhost:3001/presentaciones";

// GET: Obtener todas las presentaciones
export const getPresentaciones = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error al obtener presentaciones:", error);
    throw error;
  }
};

// POST: Registrar una nueva presentación
export const createPresentacion = async (nuevaPresentacion) => {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(nuevaPresentacion),
    });

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error al crear presentación:", error);
    throw error;
  }
};

// DELETE: Eliminar una presentación por su ID
export const deletePresentacion = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    return true;
  } catch (error) {
    console.error("Error al eliminar presentación:", error);
    throw error;
  }
};
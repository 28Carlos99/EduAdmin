// src/services/api.ts
const API_URL = "http://localhost:3000"; // Ajusta si tu backend corre en otro puerto o dominio

export const createUser = async (user: any) => {
  const res = await fetch(`${API_URL}/users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });
  if (!res.ok) throw new Error("Error al crear usuario");
  return res.json();
};

export const updateUser = async (id: string, user: any) => {
  const res = await fetch(`${API_URL}/users/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });
  if (!res.ok) throw new Error("Error al actualizar usuario");
  return res.json();
};

export const getUsers = async () => {
  const res = await fetch(`${API_URL}/users`);
  if (!res.ok) throw new Error("Error al obtener usuarios");

  const data = await res.json();

  // 🔹 Normalizamos la respuesta: siempre devolvemos un array
  if (Array.isArray(data)) {
    return data;
  }
  if (data && Array.isArray(data.users)) {
    return data.users;
  }

  console.warn("⚠️ Respuesta inesperada de getUsers:", data);
  return [];
};

export const deleteUser = async (id: string) => {
  const res = await fetch(`${API_URL}/users/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Error al eliminar usuario");
};

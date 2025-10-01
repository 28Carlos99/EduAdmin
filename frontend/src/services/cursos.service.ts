import { Curso, Profesor } from '../types';

const API_URL = 'http://localhost:3000'; // 👈 Ajusta si tu backend corre en otro puerto/host

// 🔹 Obtener todos los cursos
export const getCursos = async (): Promise<Curso[]> => {
  const res = await fetch(`${API_URL}/cursos`);
  if (!res.ok) throw new Error('Error al obtener cursos');
  return res.json();
};

// 🔹 Crear un curso nuevo
export const createCurso = async (curso: Partial<Curso>): Promise<Curso> => {
  const res = await fetch(`${API_URL}/cursos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(curso),
  });
  if (!res.ok) throw new Error('Error al crear curso');
  return res.json();
};

// 🔹 Actualizar un curso existente
export const updateCurso = async (id: number, curso: Partial<Curso>): Promise<Curso> => {
  const res = await fetch(`${API_URL}/cursos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(curso),
  });
  if (!res.ok) throw new Error('Error al actualizar curso');
  return res.json();
};

// 🔹 Eliminar un curso
export const deleteCurso = async (id: number): Promise<{ ok: boolean }> => {
  const res = await fetch(`${API_URL}/cursos/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Error al eliminar curso');
  return res.json();
};

// 🔹 Obtener todos los profesores
export const getProfesores = async (): Promise<Profesor[]> => {
  const res = await fetch(`${API_URL}/profesores`);
  if (!res.ok) throw new Error('Error al obtener profesores');
  return res.json();
};

// src/services/profesores.service.ts
import axios from "axios";
import { Profesor } from "../types"; // 👈 asegurate que tenés la interface Profesor en types.ts

// DTO para crear profesor
export interface CreateProfesorDto {
  name: string;
  email: string;
  department: string;
  specialization: string;
  phone?: string;
  address?: string;
  hireDate?: string;
  salary?: string;
  status?: string;
}

// Obtener todos los profesores
export const getProfesores = async (): Promise<Profesor[]> => {
  const res = await axios.get<Profesor[]>("http://localhost:3000/profesores");
  return res.data;
};

// Crear profesor
export const createProfesor = async (profesor: CreateProfesorDto): Promise<Profesor> => {
  const res = await axios.post<Profesor>("http://localhost:3000/profesores", profesor);
  return res.data;
};

// Actualizar profesor
export const updateProfesor = async (
  id: number,
  profesor: Partial<CreateProfesorDto>
): Promise<Profesor> => {
  const res = await axios.patch<Profesor>(`http://localhost:3000/profesores/${id}`, profesor);
  return res.data;
};

// Eliminar profesor
export const deleteProfesor = async (id: number): Promise<void> => {
  await axios.delete(`http://localhost:3000/profesores/${id}`);
};

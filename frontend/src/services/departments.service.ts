// src/services/departments.service.ts
import axios from "axios";
import { Department } from "../types";

const API_URL = "http://localhost:3000/departments";

// 🔹 Obtener todos los departamentos
export const getDepartments = async (): Promise<Department[]> => {
  const res = await axios.get<Department[]>(API_URL);
  return res.data;
};

// 🔹 Crear un departamento (no se envía id porque lo genera el back)
export const createDepartment = async (
  dept: Omit<Department, "id">
): Promise<Department> => {
  const res = await axios.post<Department>(API_URL, dept);
  return res.data;
};

// 🔹 Actualizar un departamento existente
export const updateDepartment = async (
  id: number,
  dept: Partial<Omit<Department, "id">>
): Promise<Department> => {
  const res = await axios.patch<Department>(`${API_URL}/${id}`, dept);
  return res.data;
};

// 🔹 Eliminar un departamento
export const deleteDepartment = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};

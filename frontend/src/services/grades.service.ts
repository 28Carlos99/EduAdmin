// src/services/grades.service.ts
import axios from "axios";
import { Grade } from "../types";

const API_URL = "http://localhost:3000/grades";

// 🔹 Obtener todas las calificaciones
export const getGrades = async (): Promise<Grade[]> => {
  const res = await axios.get<Grade[]>(API_URL);
  return res.data;
};

// 🔹 Crear calificación (solo los campos que espera el backend)
export const createGrade = async (grade: {
  studentId: number | string;
  courseId: number | string;
  score: number;
  term: string;
  date: string;
  observations?: string;
}): Promise<Grade> => {
  const payload = {
    studentId: Number(grade.studentId),
    courseId: Number(grade.courseId),
    score: grade.score,
    term: grade.term,
    date: grade.date,
    observations: grade.observations,
  };

  const res = await axios.post<Grade>(API_URL, payload);
  return res.data;
};

// 🔹 Actualizar calificación
export const updateGrade = async (
  id: number,
  grade: {
    studentId?: number | string;
    courseId?: number | string;
    score?: number;
    term?: string;
    date?: string;
    observations?: string;
  }
): Promise<Grade> => {
  const payload: any = { ...grade };

  if (payload.studentId) payload.studentId = Number(payload.studentId);
  if (payload.courseId) payload.courseId = Number(payload.courseId);

  const res = await axios.patch<Grade>(`${API_URL}/${id}`, payload);
  return res.data;
};

// 🔹 Eliminar calificación
export const deleteGrade = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};

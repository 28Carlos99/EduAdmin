import axios from 'axios';
import { Estudiante } from "../types";
const API_URL = 'http://localhost:3000';

export const getEstudiantes = async (): Promise<Estudiante[]> => {
  const res = await axios.get<Estudiante[]>(`${API_URL}/estudiantes`);
  return res.data;
};

export const createEstudiante = async (data: any) => {
  const res = await axios.post(`${API_URL}/estudiantes`, data);
  return res.data;
};

export const updateEstudiante = async (id: number, data: any) => {
  const res = await axios.put(`${API_URL}/estudiantes/${id}`, data);
  return res.data;
};

export const deleteEstudiante = async (id: number) => {
  const res = await axios.delete(`${API_URL}/estudiantes/${id}`);
  return res.data;
};


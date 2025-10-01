import React, { useEffect, useState } from "react";
import {
  Award,
  BookOpen,
  Users,
  Plus,
  Search,
  CreditCard as Edit,
  Trash2,
  Eye,
  Filter,
  Download,
} from "lucide-react";
import GradeForm from "./GradeForm";
import ConfirmDialog from "../common/ConfirmDialog";
import {
  getGrades,
  createGrade,
  updateGrade,
  deleteGrade,
} from "../../services/grades.service";
import { Grade } from "../../types";

const GradesDashboard: React.FC = () => {
  const [grades, setGrades] = useState<Grade[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState<Grade | null>(null);
  const [formMode, setFormMode] = useState<"create" | "edit">("create");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCourse, setFilterCourse] = useState("all");
  const [gradeToDelete, setGradeToDelete] = useState<Grade | null>(null);

  // 🔹 Cargar calificaciones desde el backend
  useEffect(() => {
    getGrades()
      .then((data) => setGrades(data))
      .catch((err) => console.error("Error cargando calificaciones", err));
  }, []);

  const gradesData = {
    averageGrade:
      grades.length > 0
        ? grades.reduce((sum, g) => sum + g.score, 0) / grades.length
        : 0,
    totalStudents: grades.length, // puedes ajustarlo según tu back
    coursesWithGrades: new Set(grades.map((g) => g.courseName)).size,
  };

  const courses = Array.from(new Set(grades.map((g) => g.courseName)));

  const getGradeColor = (score: number) => {
    if (score >= 9) return "text-green-600";
    if (score >= 7) return "text-blue-600";
    if (score >= 6) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Calificaciones</h2>
          <p className="text-gray-600 mt-1">
            Gestión de calificaciones estudiantiles
          </p>
        </div>
        <button
          onClick={() => {
            setFormMode("create");
            setSelectedGrade(null);
            setShowForm(true);
          }}
          className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-lg"
        >
          <Plus className="h-5 w-5 mr-2" />
          Nueva Calificación
        </button>
      </div>

      {/* 📊 Tarjetas resumen */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <p className="text-sm text-gray-500">Promedio General</p>
          <p className="text-2xl font-bold text-blue-600">
            {gradesData.averageGrade.toFixed(1)}
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <p className="text-sm text-gray-500">Calificaciones registradas</p>
          <p className="text-2xl font-bold text-green-600">
            {gradesData.totalStudents}
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <p className="text-sm text-gray-500">Cursos con notas</p>
          <p className="text-2xl font-bold text-purple-600">
            {gradesData.coursesWithGrades}
          </p>
        </div>
      </div>

      {/* 🔎 Filtros */}
      <div className="bg-white rounded-xl shadow-sm border p-6 flex gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            placeholder="Buscar por estudiante o curso..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 w-80"
          />
        </div>
        <select
          value={filterCourse}
          onChange={(e) => setFilterCourse(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2"
        >
          <option value="all">Todos los cursos</option>
          {courses.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <button className="flex items-center px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50">
          <Download className="h-4 w-4 mr-2" />
          Exportar
        </button>
      </div>

      {/* 📋 Tabla de Calificaciones */}
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-6 py-3 text-left">Estudiante</th>
              <th className="px-6 py-3 text-left">Curso</th>
              <th className="px-6 py-3 text-left">Período</th>
              <th className="px-6 py-3 text-left">Calificación</th>
              <th className="px-6 py-3 text-left">Fecha</th>
              <th className="px-6 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {grades
              .filter((g) => {
                const matchesSearch =
                  g.studentName
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase()) ||
                  g.courseName
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase());
                const matchesCourse =
                  filterCourse === "all" || g.courseName === filterCourse;
                return matchesSearch && matchesCourse;
              })
              .map((g) => (
                <tr key={g.id} className="hover:bg-gray-50">
                  <td className="px-6 py-3">{g.studentName}</td>
                  <td className="px-6 py-3">{g.courseName}</td>
                  <td className="px-6 py-3">{g.term}</td>
                  <td
                    className={`px-6 py-3 font-bold ${getGradeColor(g.score)}`}
                  >
                    {g.score}
                  </td>
                  <td className="px-6 py-3">
                    {new Date(g.date).toLocaleDateString("es-PY")}
                  </td>
                  <td className="px-6 py-3 text-right space-x-2">
                    <button
                      onClick={() => {
                        setSelectedGrade(g);
                        setFormMode("edit");
                        setShowForm(true);
                      }}
                      className="text-green-600 hover:text-green-900 p-1"
                      title="Editar"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => {
                        setGradeToDelete(g);
                        setShowConfirmDialog(true);
                      }}
                      className="text-red-600 hover:text-red-900 p-1"
                      title="Eliminar"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* 📌 Modal Form */}
      <GradeForm
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        onSave={async (gradeData) => {
          if (formMode === "create") {
            const nuevo = await createGrade(gradeData);
            setGrades((prev) => [nuevo, ...prev]);
          } else if (formMode === "edit" && selectedGrade) {
            const actualizado = await updateGrade(selectedGrade.id, gradeData);
            setGrades((prev) =>
              prev.map((g) => (g.id === actualizado.id ? actualizado : g))
            );
          }
        }}
        grade={selectedGrade ?? undefined}
        mode={formMode}
      />

      {/* 📌 Confirm Delete */}
      <ConfirmDialog
        isOpen={showConfirmDialog}
        onClose={() => setShowConfirmDialog(false)}
        onConfirm={async () => {
          if (gradeToDelete) {
            await deleteGrade(gradeToDelete.id);
            setGrades((prev) => prev.filter((g) => g.id !== gradeToDelete.id));
            setShowConfirmDialog(false);
          }
        }}
        title="Eliminar Calificación"
        message={`¿Eliminar la calificación de "${gradeToDelete?.studentName}" en "${gradeToDelete?.courseName}"?`}
        confirmText="Eliminar"
        cancelText="Cancelar"
      />
    </div>
  );
};

export default GradesDashboard;

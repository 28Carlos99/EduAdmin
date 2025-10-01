import React, { useState, useEffect } from "react";
import { User, BookOpen, Award, Calendar, Save } from "lucide-react";
import Modal from "../common/Modal";
import { getEstudiantes } from "../../services/estudiantes.service";
import { getCursos } from "../../services/cursos.service";
import { Estudiante, Curso, Grade } from "../../types";
import { createGrade, updateGrade } from "../../services/grades.service";

interface GradeFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (grade: Grade) => void;
  grade?: Grade;
  mode: "create" | "edit";
}

const GradeForm: React.FC<GradeFormProps> = ({
  isOpen,
  onClose,
  onSave,
  grade,
  mode,
}) => {
  const [formData, setFormData] = useState({
    studentId: "",
    courseId: "",
    score: "",
    term: "",
    date: new Date().toISOString().split("T")[0],
    observations: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [students, setStudents] = useState<Estudiante[]>([]);
  const [courses, setCourses] = useState<Curso[]>([]);

  const terms = [
    "1er Parcial",
    "2do Parcial",
    "3er Parcial",
    "Examen Final",
    "Trabajo Práctico",
    "Proyecto Final",
  ];

  // 🔹 Cargar estudiantes y cursos desde el backend
  useEffect(() => {
    getEstudiantes()
      .then((res) => setStudents(res))
      .catch((err) => console.error("Error cargando estudiantes", err));

    getCursos()
      .then((res) => setCourses(res))
      .catch((err) => console.error("Error cargando cursos", err));
  }, []);

  // 🔹 Si estoy editando, cargo los valores
  useEffect(() => {
    if (grade && mode === "edit") {
      setFormData({
        studentId: grade.studentId?.toString() || "",
        courseId: grade.courseId?.toString() || "",
        score: grade.score?.toString() || "",
        term: grade.term || "",
        date: grade.date || new Date().toISOString().split("T")[0],
        observations: grade.observations || "",
      });
    } else {
      setFormData({
        studentId: "",
        courseId: "",
        score: "",
        term: "",
        date: new Date().toISOString().split("T")[0],
        observations: "",
      });
    }
  }, [grade, mode, isOpen]);

  // 🔹 Manejo de cambios en los inputs
  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // 🔹 Validación
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.studentId) {
      newErrors.studentId = "El estudiante es requerido";
    }
    if (!formData.courseId) {
      newErrors.courseId = "El curso es requerido";
    }
    if (!formData.score.trim()) {
      newErrors.score = "La calificación es requerida";
    } else {
      const score = parseFloat(formData.score);
      if (isNaN(score) || score < 0 || score > 10) {
        newErrors.score = "La calificación debe ser un número entre 0 y 10";
      }
    }
    if (!formData.term) {
      newErrors.term = "El período es requerido";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 🔹 Guardar calificación
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      let saved: Grade;
      if (mode === "create") {
        saved = await createGrade({
          studentId: Number(formData.studentId),
          courseId: Number(formData.courseId),
          score: parseFloat(formData.score),
          term: formData.term,
          date: formData.date,
          observations: formData.observations,
        });
      } else {
        saved = await updateGrade(Number(grade?.id), {
          studentId: Number(formData.studentId),
          courseId: Number(formData.courseId),
          score: parseFloat(formData.score),
          term: formData.term,
          date: formData.date,
          observations: formData.observations,
        });
      }

      onSave(saved);
      onClose();
    } catch (err) {
      console.error("Error guardando calificación", err);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === "create" ? "Nueva Calificación" : "Editar Calificación"}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 🔹 Select Estudiantes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <User className="h-4 w-4 inline mr-2" />
              Estudiante
            </label>
            <select
              name="studentId"
              value={formData.studentId}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.studentId ? "border-red-500" : "border-gray-300"
              }`}
            >
              <option value="">Seleccionar estudiante</option>
              {students.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.name}
                </option>
              ))}
            </select>
            {errors.studentId && (
              <p className="text-red-500 text-sm mt-1">{errors.studentId}</p>
            )}
          </div>

          {/* 🔹 Select Cursos */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <BookOpen className="h-4 w-4 inline mr-2" />
              Curso
            </label>
            <select
              name="courseId"
              value={formData.courseId}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.courseId ? "border-red-500" : "border-gray-300"
              }`}
            >
              <option value="">Seleccionar curso</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.nombre}
                </option>
              ))}
            </select>
            {errors.courseId && (
              <p className="text-red-500 text-sm mt-1">{errors.courseId}</p>
            )}
          </div>
        </div>

        {/* 🔹 Calificación, período y fecha */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Award className="h-4 w-4 inline mr-2" />
              Calificación (0-10)
            </label>
            <input
              type="number"
              name="score"
              value={formData.score}
              onChange={handleInputChange}
              min="0"
              max="10"
              step="0.1"
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.score ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="8.5"
            />
            {errors.score && (
              <p className="text-red-500 text-sm mt-1">{errors.score}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Período
            </label>
            <select
              name="term"
              value={formData.term}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.term ? "border-red-500" : "border-gray-300"
              }`}
            >
              <option value="">Seleccionar período</option>
              {terms.map((term) => (
                <option key={term} value={term}>
                  {term}
                </option>
              ))}
            </select>
            {errors.term && (
              <p className="text-red-500 text-sm mt-1">{errors.term}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="h-4 w-4 inline mr-2" />
              Fecha
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* 🔹 Observaciones */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Observaciones
          </label>
          <textarea
            name="observations"
            value={formData.observations}
            onChange={handleInputChange}
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Observaciones adicionales..."
          />
        </div>

        {/* 🔹 Botones */}
        <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
          >
            <Save className="h-5 w-5 mr-2" />
            {mode === "create" ? "Registrar Calificación" : "Guardar Cambios"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default GradeForm;

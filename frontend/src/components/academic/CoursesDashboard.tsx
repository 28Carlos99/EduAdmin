import React, { useState, useEffect } from "react";
import {
  BookPlus,
  Search,
  CreditCard as Edit,
  Trash2,
  Filter,
  Download,
  BookOpen,
} from "lucide-react";
import CourseForm from "./CourseForm";
import ConfirmDialog from "../common/ConfirmDialog";
import {
  getCursos,
  createCurso,
  updateCurso,
  deleteCurso,
} from "../../services/cursos.service";
import { Curso } from "../../types";

const CoursesDashboard: React.FC = () => {
  const [courses, setCourses] = useState<Curso[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Curso | null>(null);
  const [formMode, setFormMode] = useState<"create" | "edit">("create");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("all");
  const [courseToDelete, setCourseToDelete] = useState<Curso | null>(null);

  const departments = [
    "Ingeniería",
    "Ciencias",
    "Medicina",
    "Derecho",
    "Administración",
  ];

  // 🔹 Cargar cursos desde el backend al montar el componente
  useEffect(() => {
    getCursos().then(setCourses).catch(console.error);
  }, []);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Cursos</h2>
        <button
          onClick={() => {
            setFormMode("create");
            setSelectedCourse(null);
            setShowForm(true);
          }}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <BookPlus className="h-5 w-5 mr-2" />
          Nuevo Curso
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
        <div className="p-4 border-b border-gray-200">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Buscar cursos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-gray-400" />
                <select
                  value={filterDepartment}
                  onChange={(e) => setFilterDepartment(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">Todos los departamentos</option>
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>
              <button className="flex items-center px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Download className="h-4 w-4 mr-2" />
                Exportar
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Curso
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Departamento
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Profesor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Capacidad
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {courses
                .filter((course) => {
                  const matchesSearch =
                    course.nombre
                      .toLowerCase()
                      .includes(searchTerm.toLowerCase()) ||
                    course.codigo
                      .toLowerCase()
                      .includes(searchTerm.toLowerCase());
                  const matchesDepartment =
                    filterDepartment === "all" ||
                    course.departamento === filterDepartment;
                  return matchesSearch && matchesDepartment;
                })
                .map((course) => (
                  <tr key={course.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 flex-shrink-0">
                          <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                            <BookOpen className="h-5 w-5 text-blue-600" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {course.nombre}
                          </div>
                          <div className="text-sm text-gray-500">
                            Código: {course.codigo}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {course.departamento}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {course.profesor ? course.profesor.name : "---"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {course.capacidad}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        {course.estado}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => {
                            setSelectedCourse(course);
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
                            setCourseToDelete(course);
                            setShowConfirmDialog(true);
                          }}
                          className="text-red-600 hover:text-red-900 p-1"
                          title="Eliminar"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Course Form Modal */}
      <CourseForm
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        onSave={async (courseData) => {
          if (formMode === "create") {
            const nuevo = await createCurso(courseData);
            setCourses((prev) => [...prev, nuevo]);
          } else if (formMode === "edit" && courseData.id) {
            const actualizado = await updateCurso(courseData.id, courseData);
            setCourses((prev) =>
              prev.map((c) => (c.id === actualizado.id ? actualizado : c))
            );
          }
        }}
        course={selectedCourse}
        mode={formMode}
      />

      {/* Confirm Delete Dialog */}
      <ConfirmDialog
        isOpen={showConfirmDialog}
        onClose={() => setShowConfirmDialog(false)}
        onConfirm={async () => {
          if (courseToDelete) {
            await deleteCurso(courseToDelete.id);
            setCourses((prev) =>
              prev.filter((c) => c.id !== courseToDelete.id)
            );
            setShowConfirmDialog(false);
            setCourseToDelete(null);
          }
        }}
        title="Eliminar Curso"
        message={`¿Estás seguro de que deseas eliminar el curso "${courseToDelete?.nombre}"? Esta acción no se puede deshacer.`}
        confirmText="Eliminar"
        cancelText="Cancelar"
      />
    </div>
  );
};

export default CoursesDashboard;

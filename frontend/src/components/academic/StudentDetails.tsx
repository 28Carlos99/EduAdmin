import React, { useState, useEffect } from "react";
import { UserPlus, Eye, Edit, Trash2 } from "lucide-react";
import StudentForm from "./StudentForm";
import StudentDetails from "./StudentDetails";
import ConfirmDialog from "../common/ConfirmDialog";
import {
  getEstudiantes,
  deleteEstudiante,
} from "../../services/estudiantes.service";

interface Student {
  id: number;
  name: string;
  email: string;
  enrollmentNumber: string;
  department?: string;
  semester?: number;
  phone?: string;
  address?: string;
}

const StudentsDashboard: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [formMode, setFormMode] = useState<"create" | "edit">("create");
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);

  // 🔹 Cargar estudiantes desde el backend
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const data = await getEstudiantes();
      setStudents(data);
    } catch (err) {
      console.error("Error cargando estudiantes:", err);
    }
  };

  // 👉 Se recibe el estudiante que se guardó para refrescar lista
  const handleSave = async (_student: Student) => {
    await fetchStudents();
  };

  const handleDelete = async () => {
    if (studentToDelete) {
      try {
        await deleteEstudiante(studentToDelete.id);
        fetchStudents();
        setShowConfirmDialog(false);
        setStudentToDelete(null);
      } catch (err) {
        console.error("Error eliminando estudiante:", err);
      }
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Estudiantes</h2>
        <button
          onClick={() => {
            setFormMode("create");
            setSelectedStudent(null);
            setShowForm(true);
          }}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <UserPlus className="h-5 w-5 mr-2" />
          Nuevo Estudiante
        </button>
      </div>

      {/* Tabla de estudiantes */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="px-4 py-2">Nombre</th>
            <th className="px-4 py-2">Email</th>
            <th className="px-4 py-2">Matrícula</th>
            <th className="px-4 py-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id} className="border-t">
              <td className="px-4 py-2">{student.name}</td>
              <td className="px-4 py-2">{student.email}</td>
              <td className="px-4 py-2">{student.enrollmentNumber}</td>
              <td className="px-4 py-2 flex gap-2">
                <button
                  onClick={() => {
                    setSelectedStudent(student);
                    setShowDetails(true);
                  }}
                  className="text-blue-600"
                  title="Ver detalles"
                >
                  <Eye />
                </button>
                <button
                  onClick={() => {
                    setSelectedStudent(student);
                    setFormMode("edit");
                    setShowForm(true);
                  }}
                  className="text-green-600"
                  title="Editar"
                >
                  <Edit />
                </button>
                <button
                  onClick={() => {
                    setStudentToDelete(student);
                    setShowConfirmDialog(true);
                  }}
                  className="text-red-600"
                  title="Eliminar"
                >
                  <Trash2 />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal Crear/Editar */}
      <StudentForm
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        onSave={handleSave}
        student={selectedStudent || undefined}
        mode={formMode}
      />

      {/* Modal Detalles */}
<StudentForm
  isOpen={showForm}
  onClose={() => setShowForm(false)}
  onSave={async (studentData) => {
    await handleSave(studentData); // 👈 asegúrate de recibir y pasar el objeto
  }}
  student={selectedStudent}
  mode={formMode}
/>


      {/* Confirmar eliminación */}
      <ConfirmDialog
        isOpen={showConfirmDialog}
        onClose={() => setShowConfirmDialog(false)}
        onConfirm={handleDelete}
        title="Eliminar Estudiante"
        message={`¿Seguro que deseas eliminar a ${studentToDelete?.name}?`}
        confirmText="Eliminar"
        cancelText="Cancelar"
      />
    </div>
  );
};

export default StudentsDashboard;



import React, { useState, useEffect } from 'react';
import { UserPlus, Search, CreditCard as Edit, Trash2, Eye, Filter, Download } from 'lucide-react';
import StudentForm from './StudentForm';
import StudentDetails from './StudentDetails';
import { Estudiante } from "../../types";
import ConfirmDialog from '../common/ConfirmDialog';
import {
  getEstudiantes,
  createEstudiante,
  updateEstudiante,
  deleteEstudiante,
} from '../../services/estudiantes.service';

const StudentsDashboard: React.FC = () => {
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [studentToDelete, setStudentToDelete] = useState<any>(null);

  const departments = ['Ingeniería', 'Ciencias', 'Medicina', 'Derecho', 'Administración'];

  // 🔹 Cargar estudiantes desde backend
  useEffect(() => {
    setLoading(true);
    getEstudiantes()
      .then((data) => {
        setStudents(data);
      })
      .catch((err) => {
        console.error('Error al cargar estudiantes:', err);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (studentData: any) => {
    try {
      if (formMode === 'create') {
        const nuevo = await createEstudiante(studentData);
        setStudents((prev) => [...prev, nuevo]);
      } else {
        const actualizado = await updateEstudiante(studentData.id, studentData);
        setStudents((prev) =>
          prev.map((s) => (s.id === studentData.id ? { ...s, ...studentData } : s)),
        );
      }
    } catch (error) {
      console.error('Error guardando estudiante:', error);
    }
  };

  const handleDelete = async () => {
    if (studentToDelete) {
      try {
        await deleteEstudiante(studentToDelete.id);
        setStudents((prev) => prev.filter((s) => s.id !== studentToDelete.id));
      } catch (error) {
        console.error('Error eliminando estudiante:', error);
      } finally {
        setShowConfirmDialog(false);
        setStudentToDelete(null);
      }
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Estudiantes</h2>
        <button
          onClick={() => {
            setFormMode('create');
            setSelectedStudent(null);
            setShowForm(true);
          }}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <UserPlus className="h-5 w-5 mr-2" />
          Nuevo Estudiante
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
        <div className="p-4 border-b border-gray-200">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Buscar estudiantes..."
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

        {loading ? (
          <div className="p-6 text-center text-gray-500">Cargando estudiantes...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Estudiante
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Matrícula
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Departamento
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Semestre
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
                {students
                  .filter((student) => {
                    const matchesSearch =
                      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      student.enrollmentNumber.includes(searchTerm);
                    const matchesDepartment =
                      filterDepartment === 'all' || student.department === filterDepartment;
                    return matchesSearch && matchesDepartment;
                  })
                  .map((student) => (
                    <tr key={student.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-10 w-10 flex-shrink-0">
                            <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                              <span className="text-gray-600 font-medium">
                                {student.name.split(' ').map((n: string) => n[0]).join('')}
                              </span>
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{student.name}</div>
                            <div className="text-sm text-gray-500">{student.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{student.enrollmentNumber}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{student.department}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{student.semester}° Semestre</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          Activo
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => {
                              setSelectedStudent(student);
                              setShowDetails(true);
                            }}
                            className="text-blue-600 hover:text-blue-900 p-1"
                            title="Ver detalles"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => {
                              setSelectedStudent(student);
                              setFormMode('edit');
                              setShowForm(true);
                            }}
                            className="text-green-600 hover:text-green-900 p-1"
                            title="Editar"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => {
                              setStudentToDelete(student);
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
        )}
      </div>

      {/* Student Form Modal */}
      <StudentForm
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        onSave={handleSave}
        student={selectedStudent}
        mode={formMode}
      />

      {/* Student Details Modal */}
<StudentForm
  isOpen={showForm}
  onClose={() => setShowForm(false)}
  onSave={async (studentData) => {
    await handleSave(studentData); // 👈 asegúrate de recibir y pasar el objeto
  }}
  student={selectedStudent}
  mode={formMode}
/>


      {/* Confirm Delete Dialog */}
      <ConfirmDialog
        isOpen={showConfirmDialog}
        onClose={() => setShowConfirmDialog(false)}
        onConfirm={handleDelete}
        title="Eliminar Estudiante"
        message={`¿Estás seguro de que deseas eliminar al estudiante "${studentToDelete?.name}"? Esta acción no se puede deshacer.`}
        confirmText="Eliminar"
        cancelText="Cancelar"
      />
    </div>
  );
};

export default StudentsDashboard;

import React, { useState, useEffect } from "react";
import { FolderPlus, Search, MoreVertical, Building2, Edit, Trash2 } from "lucide-react";
import {
  getDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment,
} from "../../services/departments.service";
import { Department } from "../../types";
import DepartmentForm from "./DepartmentForm";
import ConfirmDialog from "../common/ConfirmDialog";

const DepartmentsDashboard: React.FC = () => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [formMode, setFormMode] = useState<"create" | "edit">("create");
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);

  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [departmentToDelete, setDepartmentToDelete] = useState<Department | null>(null);

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      setLoading(true);
      const data = await getDepartments();
      setDepartments(data);
    } catch (err) {
      console.error("Error cargando departamentos:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Departamentos</h2>
        <button
          onClick={() => {
            setFormMode("create");
            setSelectedDepartment(null);
            setShowForm(true);
          }}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <FolderPlus className="h-5 w-5 mr-2" />
          Nuevo Departamento
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Buscar departamentos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <p className="text-center py-4">Cargando departamentos...</p>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Departamento</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Director</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {departments
                  .filter((d) => d.name.toLowerCase().includes(searchTerm.toLowerCase()))
                  .map((department) => (
                    <tr key={department.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-10 w-10 flex-shrink-0">
                            <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                              <Building2 className="h-5 w-5 text-purple-600" />
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{department.name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">{department.head}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            department.status === "active"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {department.status === "active" ? "Activo" : "Inactivo"}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => {
                              setSelectedDepartment(department);
                              setFormMode("edit");
                              setShowForm(true);
                            }}
                            className="text-green-600 hover:text-green-900 p-1"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => {
                              setDepartmentToDelete(department);
                              setShowConfirmDialog(true);
                            }}
                            className="text-red-600 hover:text-red-900 p-1"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Modal Crear/Editar */}
    <DepartmentForm
  isOpen={showForm}
  onClose={() => setShowForm(false)}
  mode={formMode}
  department={selectedDepartment}
  onSave={async (data) => {
    if (formMode === "create") {
      const nuevo = await createDepartment(data);
      setDepartments((prev) => [...prev, nuevo]);
    } else if (formMode === "edit" && selectedDepartment) {
      const actualizado = await updateDepartment(selectedDepartment.id, data);
      setDepartments((prev) =>
        prev.map((d) => (d.id === actualizado.id ? actualizado : d))
      );
    }
  }}
/>


      {/* Confirmar eliminación */}
      <ConfirmDialog
        isOpen={showConfirmDialog}
        onClose={() => setShowConfirmDialog(false)}
        onConfirm={async () => {
          if (departmentToDelete) {
            await deleteDepartment(departmentToDelete.id);
            setDepartments((prev) => prev.filter((d) => d.id !== departmentToDelete.id));
            setShowConfirmDialog(false);
            setDepartmentToDelete(null);
          }
        }}
        title="Eliminar Departamento"
        message={`¿Seguro que deseas eliminar el departamento "${departmentToDelete?.name}"?`}
        confirmText="Eliminar"
        cancelText="Cancelar"
      />
    </div>
  );
};

export default DepartmentsDashboard;

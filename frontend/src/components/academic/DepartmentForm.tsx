import React, { useState, useEffect } from "react";
import { Department } from "../../types";

interface DepartmentFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (department: Omit<Department, "id">) => Promise<void>;
  department: Department | null;
  mode: "create" | "edit";
}


const DepartmentForm: React.FC<DepartmentFormProps> = ({
  isOpen,
  onClose,
  onSave,
  department,
  mode,
}) => {
  const [formData, setFormData] = useState<Partial<Department>>({
    name: "",
    head: "",
    status: "active",
  });

  useEffect(() => {
    if (department) {
      setFormData(department);
    } else {
      setFormData({ name: "", head: "", status: "active" });
    }
  }, [department]);

  if (!isOpen) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  await onSave({
    name: formData.name || "",
    head: formData.head || "",
    status: formData.status || "active",
  });
  onClose();
};


  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
        <h2 className="text-xl font-semibold mb-4">
          {mode === "create" ? "Nuevo Departamento" : "Editar Departamento"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Nombre</label>
            <input
              type="text"
              name="name"
              value={formData.name || ""}
              onChange={handleChange}
              required
              className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Director</label>
            <input
              type="text"
              name="head"
              value={formData.head || ""}
              onChange={handleChange}
              required
              className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Estado</label>
            <select
              name="status"
              value={formData.status || "active"}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="active">Activo</option>
              <option value="inactive">Inactivo</option>
            </select>
          </div>
          <div className="flex justify-end space-x-2 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              {mode === "create" ? "Crear" : "Actualizar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DepartmentForm;

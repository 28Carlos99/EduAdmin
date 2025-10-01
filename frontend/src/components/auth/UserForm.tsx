import React, { useState, useEffect } from "react";
import { User as UserIcon, Mail, Key, UserPlus, Shield, Save } from "lucide-react";
import Modal from "../common/Modal";
import { User } from "../../types";
import { createUser, updateUser } from "../../services/user.service"; // servicios del backend

interface UserFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void; // 👈 ahora solo notifica al padre
  user?: User;
  mode: "create" | "edit";
}

const UserForm: React.FC<UserFormProps> = ({ isOpen, onClose, onSave, user, mode }) => {
  const [formData, setFormData] = useState<User>({
    id: "",
    name: "",
    email: "",
    username: "",
    password: "",
    role: "student",
    avatar: "",
    permissions: [],
    isActive: true,
    createdAt: new Date(),
    lastLogin: undefined,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const roles = [
    { id: "admin", name: "Administrador" },
    { id: "academic", name: "Coordinador Académico" },
    { id: "financial", name: "Coordinador Financiero" },
    { id: "secretary", name: "Secretario/a" },
    { id: "student", name: "Estudiante" },
  ];

  // 🔹 cargar usuario en modo edición o resetear
  useEffect(() => {
    if (user && mode === "edit") {
      setFormData({ ...user, password: "" }); // no mostrar contraseña
    } else {
      setFormData({
        id: "",
        name: "",
        email: "",
        username: "",
        password: "",
        role: "student",
        avatar: "",
        permissions: [],
        isActive: true,
        createdAt: new Date(),
        lastLogin: undefined,
      });
    }
  }, [user, mode, isOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "El nombre es requerido";
    if (!formData.email.trim()) newErrors.email = "El email es requerido";
    if (!formData.username.trim()) newErrors.username = "El usuario es requerido";
    if (mode === "create" && !formData.password?.trim()) {
      newErrors.password = "La contraseña es requerida";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      // 👉 limpiamos payload: solo lo necesario
      const payload = {
        name: formData.name,
        email: formData.email,
        username: formData.username,
        password: formData.password,
        role: formData.role,
      };

      if (mode === "create") {
        await createUser(payload); // POST
      } else if (mode === "edit" && formData.id) {
        await updateUser(formData.id, payload); // PATCH
      }

      onSave(); // refresca lista en el padre
      onClose();
    } catch (error) {
      console.error("❌ Error guardando usuario:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === "create" ? "Nuevo Usuario" : "Editar Usuario"}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Nombre y Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              <UserIcon className="inline h-4 w-4 mr-2" />
              Nombre Completo
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-lg"
              placeholder="Nombre del usuario"
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              <Mail className="inline h-4 w-4 mr-2" />
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-lg"
              placeholder="usuario@ejemplo.com"
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
          </div>
        </div>

        {/* Usuario y Password */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              <UserPlus className="inline h-4 w-4 mr-2" />
              Usuario
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-lg"
              placeholder="nombreusuario"
            />
            {errors.username && <p className="text-red-500 text-sm">{errors.username}</p>}
          </div>

          {mode === "create" && (
            <div>
              <label className="block text-sm font-medium mb-2">
                <Key className="inline h-4 w-4 mr-2" />
                Contraseña
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg"
                placeholder="********"
              />
              {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
            </div>
          )}
        </div>

        {/* Rol */}
        <div>
          <label className="block text-sm font-medium mb-2">
            <Shield className="inline h-4 w-4 mr-2" />
            Rol
          </label>
          <select
            name="role"
            value={formData.role}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border rounded-lg"
          >
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        </div>

        {/* Botones */}
        <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 border rounded-lg"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg flex items-center"
          >
            <Save className="h-4 w-4 mr-2" />
            {submitting
              ? "Guardando..."
              : mode === "create"
              ? "Crear Usuario"
              : "Guardar Cambios"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default UserForm;

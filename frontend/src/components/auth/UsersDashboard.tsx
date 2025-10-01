import React, { useState, useEffect } from "react";
import { UserPlus, Edit, Trash2 } from "lucide-react";
import UserForm from "./UserForm";
import ConfirmDialog from "../common/ConfirmDialog";
import { User } from "../../types";
import { getUsers, deleteUser } from "../../services/user.service";

const UsersDashboard: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [formMode, setFormMode] = useState<"create" | "edit">("create");
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  // 🔹 Cargar usuarios desde el backend
  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await getUsers();
      const normalized = Array.isArray(data)
        ? data
        : data?.users && Array.isArray(data.users)
        ? data.users
        : [];
      setUsers(normalized);
    } catch (error) {
      console.error("Error cargando usuarios:", error);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleSave = async () => {
    await loadUsers();
    setShowForm(false);
  };

  const handleDelete = async () => {
    try {
      if (userToDelete?.id) {
        await deleteUser(userToDelete.id);
        await loadUsers();
      }
    } catch (error) {
      console.error("Error eliminando usuario:", error);
    } finally {
      setShowConfirmDialog(false);
      setUserToDelete(null);
    }
  };

  return (
    <div className="p-6">
      {/* Encabezado con título y botón */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Usuarios</h2>
        <button
          onClick={() => {
            setFormMode("create");
            setSelectedUser(null);
            setShowForm(true);
          }}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <UserPlus className="h-5 w-5 mr-2" />
          Nuevo Usuario
        </button>
      </div>

      {/* Contenido */}
      {loading ? (
        <div className="p-6 text-center text-gray-500">Cargando usuarios...</div>
      ) : users.length === 0 ? (
        <div className="p-6 text-center text-gray-500">
          No hay usuarios registrados.
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow border">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Usuario</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rol</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Estado</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Acciones</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">{user.name}</td>
                  <td className="px-6 py-4">{user.email}</td>
                  <td className="px-6 py-4">{user.username}</td>
                  <td className="px-6 py-4 capitalize">{user.role}</td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        user.isActive
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {user.isActive ? "Activo" : "Inactivo"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => {
                          setSelectedUser(user);
                          setFormMode("edit");
                          setShowForm(true);
                        }}
                        className="text-green-600 hover:text-green-900"
                        title="Editar"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => {
                          setUserToDelete(user);
                          setShowConfirmDialog(true);
                        }}
                        className="text-red-600 hover:text-red-900"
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

      {/* Modal Crear/Editar */}
      <UserForm
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        onSave={handleSave}
        user={selectedUser || undefined}
        mode={formMode}
      />

      {/* Confirmar eliminación */}
      <ConfirmDialog
        isOpen={showConfirmDialog}
        onClose={() => setShowConfirmDialog(false)}
        onConfirm={handleDelete}
        title="Eliminar Usuario"
        message={`¿Seguro que deseas eliminar a ${userToDelete?.name}?`}
        confirmText="Eliminar"
        cancelText="Cancelar"
      />
    </div>
  );
};

export default UsersDashboard;

import React, { useState } from 'react';
import { User, Shield, Users, DollarSign, FileText, Settings } from 'lucide-react';
import Modal from './Modal';

interface UserRoleManagerProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: any;
  onUpdateRole: (userId: string, role: string, permissions: string[]) => void;
}

const UserRoleManager: React.FC<UserRoleManagerProps> = ({ isOpen, onClose, currentUser, onUpdateRole }) => {
  const [selectedRole, setSelectedRole] = useState(currentUser?.role || 'secretary');
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>(currentUser?.permissions || []);

  const roles = [
    {
      id: 'admin',
      name: 'Administrador',
      description: 'Acceso completo al sistema',
      icon: <Shield className="h-5 w-5" />,
      color: 'text-red-600 bg-red-100',
      permissions: ['all']
    },
    {
      id: 'academic',
      name: 'Coordinador Académico',
      description: 'Gestión de estudiantes, profesores y cursos',
      icon: <Users className="h-5 w-5" />,
      color: 'text-blue-600 bg-blue-100',
      permissions: ['students', 'professors', 'courses', 'departments', 'grades']
    },
    {
      id: 'financial',
      name: 'Coordinador Financiero',
      description: 'Gestión de pagos y contabilidad',
      icon: <DollarSign className="h-5 w-5" />,
      color: 'text-green-600 bg-green-100',
      permissions: ['payments', 'accounting', 'reports']
    },
    {
      id: 'secretary',
      name: 'Secretario/a',
      description: 'Acceso limitado a consultas',
      icon: <FileText className="h-5 w-5" />,
      color: 'text-purple-600 bg-purple-100',
      permissions: ['students_read', 'courses_read', 'payments_read']
    }
  ];

  const allPermissions = [
    { id: 'students', name: 'Gestión de Estudiantes' },
    { id: 'professors', name: 'Gestión de Profesores' },
    { id: 'courses', name: 'Gestión de Cursos' },
    { id: 'departments', name: 'Gestión de Departamentos' },
    { id: 'grades', name: 'Gestión de Calificaciones' },
    { id: 'payments', name: 'Gestión de Pagos' },
    { id: 'accounting', name: 'Contabilidad' },
    { id: 'reports', name: 'Informes' }
  ];

  const handleRoleChange = (roleId: string) => {
    setSelectedRole(roleId);
    const role = roles.find(r => r.id === roleId);
    if (role) {
      if (role.permissions.includes('all')) {
        setSelectedPermissions(allPermissions.map(p => p.id));
      } else {
        setSelectedPermissions(role.permissions);
      }
    }
  };

  const handlePermissionToggle = (permissionId: string) => {
    setSelectedPermissions(prev => 
      prev.includes(permissionId)
        ? prev.filter(p => p !== permissionId)
        : [...prev, permissionId]
    );
  };

  const handleSave = () => {
    onUpdateRole(currentUser.id, selectedRole, selectedPermissions);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Gestión de Roles y Permisos" size="lg">
      <div className="space-y-6">
        {/* User Info */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-medium">
                {currentUser?.name?.split(' ').map((n: string) => n[0]).join('') || 'U'}
              </span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">{currentUser?.name || 'Usuario'}</h3>
              <p className="text-sm text-gray-600">{currentUser?.email || 'email@ejemplo.com'}</p>
            </div>
          </div>
        </div>

        {/* Role Selection */}
        <div>
          <h4 className="text-lg font-semibold text-gray-800 mb-4">Seleccionar Rol</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {roles.map((role) => (
              <div
                key={role.id}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  selectedRole === role.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => handleRoleChange(role.id)}
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${role.color}`}>
                    {role.icon}
                  </div>
                  <div>
                    <h5 className="font-medium text-gray-800">{role.name}</h5>
                    <p className="text-sm text-gray-600">{role.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Permissions */}
        <div>
          <h4 className="text-lg font-semibold text-gray-800 mb-4">Permisos Específicos</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {allPermissions.map((permission) => (
              <label
                key={permission.id}
                className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100"
              >
                <input
                  type="checkbox"
                  checked={selectedPermissions.includes(permission.id)}
                  onChange={() => handlePermissionToggle(permission.id)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="text-sm font-medium text-gray-700">{permission.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
          >
            <Settings className="h-4 w-4 mr-2" />
            Guardar Cambios
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default UserRoleManager;
import React, { useState, useEffect } from 'react';
import { User, Mail, Hash, Building2, GraduationCap, Save } from 'lucide-react';
import Modal from '../common/Modal';
import { createEstudiante, updateEstudiante } from '../../services/estudiantes.service';

interface StudentFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (student: any) => void | Promise<void>; // ✅ ahora acepta un estudiante
  student?: any;
  mode: 'create' | 'edit';
}

const StudentForm: React.FC<StudentFormProps> = ({ isOpen, onClose, onSave, student, mode }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    enrollmentNumber: '',
    department: '',
    semester: 1,
    phone: '',
    address: '',
    birthDate: '',
    emergencyContact: '',
    emergencyPhone: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const departments = [
    'Ingeniería',
    'Ciencias',
    'Medicina',
    'Derecho',
    'Administración',
    'Contabilidad',
    'Psicología',
    'Arquitectura'
  ];

  // Cargar datos si estamos en modo edición
  useEffect(() => {
    if (student && mode === 'edit') {
      setFormData({
        name: student.name || '',
        email: student.email || '',
        enrollmentNumber: student.enrollmentNumber || '',
        department: student.department || '',
        semester: student.semester || 1,
        phone: student.phone || '',
        address: student.address || '',
        birthDate: student.birthDate || '',
        emergencyContact: student.emergencyContact || '',
        emergencyPhone: student.emergencyPhone || ''
      });
    } else {
      setFormData({
        name: '',
        email: '',
        enrollmentNumber: '',
        department: '',
        semester: 1,
        phone: '',
        address: '',
        birthDate: '',
        emergencyContact: '',
        emergencyPhone: ''
      });
    }
  }, [student, mode, isOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'El nombre es requerido';
    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El email no es válido';
    }
    if (!formData.enrollmentNumber.trim()) newErrors.enrollmentNumber = 'El número de matrícula es requerido';
    if (!formData.department) newErrors.department = 'El departamento es requerido';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      let savedStudent;
      if (mode === 'create') {
        savedStudent = await createEstudiante(formData); // ✅ llamada al back (POST)
      } else {
        savedStudent = await updateEstudiante(student.id, formData); // ✅ llamada al back (PUT)
      }

      onSave(savedStudent); // ✅ devuelve el estudiante guardado al dashboard
      onClose();
    } catch (error) {
      console.error("Error al guardar el estudiante:", error);
      alert("Hubo un error al guardar el estudiante.");
    }
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={mode === 'create' ? 'Nuevo Estudiante' : 'Editar Estudiante'}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Información básica */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <User className="h-4 w-4 inline mr-2" />
              Nombre Completo
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.name ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Nombre completo del estudiante"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Mail className="h-4 w-4 inline mr-2" />
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="email@ejemplo.com"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>
        </div>

        {/* Información académica */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Hash className="h-4 w-4 inline mr-2" />
              Número de Matrícula
            </label>
            <input
              type="text"
              name="enrollmentNumber"
              value={formData.enrollmentNumber}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.enrollmentNumber ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="2024-001"
            />
            {errors.enrollmentNumber && <p className="text-red-500 text-sm mt-1">{errors.enrollmentNumber}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Building2 className="h-4 w-4 inline mr-2" />
              Departamento
            </label>
            <select
              name="department"
              value={formData.department}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.department ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Seleccionar departamento</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
            {errors.department && <p className="text-red-500 text-sm mt-1">{errors.department}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <GraduationCap className="h-4 w-4 inline mr-2" />
              Semestre
            </label>
            <select
              name="semester"
              value={formData.semester}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {[1,2,3,4,5,6,7,8,9,10].map(sem => (
                <option key={sem} value={sem}>{sem}° Semestre</option>
              ))}
            </select>
          </div>
        </div>

        {/* Info contacto */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Teléfono
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="0981-123456"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fecha de Nacimiento
            </label>
            <input
              type="date"
              name="birthDate"
              value={formData.birthDate}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Dirección
          </label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Dirección completa"
          />
        </div>

        {/* Contacto emergencia */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Contacto de Emergencia
            </label>
            <input
              type="text"
              name="emergencyContact"
              value={formData.emergencyContact}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Nombre del contacto"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Teléfono de Emergencia
            </label>
            <input
              type="tel"
              name="emergencyPhone"
              value={formData.emergencyPhone}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="0981-654321"
            />
          </div>
        </div>

        {/* Botones */}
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
            {mode === 'create' ? 'Crear Estudiante' : 'Guardar Cambios'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default StudentForm;

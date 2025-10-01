import React, { useState, useEffect } from 'react';
import { BookOpen, User, Building2, Hash, Save } from 'lucide-react';
import Modal from '../common/Modal';
import { getProfesores } from '../../services/cursos.service';
import { Curso, Profesor } from '../../types';

interface CourseFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (courseData: Curso) => Promise<void>;
  course?: Curso | null;   // 👈 ahora acepta null también
  mode: "create" | "edit";
}


const CourseForm: React.FC<CourseFormProps> = ({ isOpen, onClose, onSave, course, mode }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    codigo: '',
    departamento: '',
    profesorId: '',
    creditos: 3,
    descripcion: '',
    horario: '',
    capacidad: 30,
    estado: 'Activo'
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [profesores, setProfesores] = useState<Profesor[]>([]);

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

  useEffect(() => {
    // 🔹 Cargar profesores desde el backend
    getProfesores()
      .then(setProfesores)
      .catch((err) => console.error('Error cargando profesores:', err));
  }, []);

  useEffect(() => {
    if (course && mode === 'edit') {
      setFormData({
        nombre: course.nombre || '',
        codigo: course.codigo || '',
        departamento: course.departamento || '',
        profesorId: course.profesor?.id?.toString() || '',
        creditos: course.creditos || 3,
        descripcion: course.descripcion || '',
        horario: course.horario || '',
        capacidad: course.capacidad || 30,
        estado: course.estado || 'Activo'
      });
    } else {
      setFormData({
        nombre: '',
        codigo: '',
        departamento: '',
        profesorId: '',
        creditos: 3,
        descripcion: '',
        horario: '',
        capacidad: 30,
        estado: 'Activo'
      });
    }
  }, [course, mode, isOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.nombre.trim()) newErrors.nombre = 'El nombre del curso es requerido';
    if (!formData.codigo.trim()) newErrors.codigo = 'El código del curso es requerido';
    if (!formData.departamento) newErrors.departamento = 'El departamento es requerido';
    if (!formData.profesorId) newErrors.profesorId = 'El profesor es requerido';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      const courseData: Curso = {
        ...formData,
        profesorId: parseInt(formData.profesorId, 10),
        id: course?.id || 0,
        profesor: profesores.find(p => p.id === parseInt(formData.profesorId, 10)) || undefined,
      } as any; // 👈 tipado forzado porque el backend arma el objeto completo

      onSave(courseData);
      onClose();
    }
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={mode === 'create' ? 'Nuevo Curso' : 'Editar Curso'}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <BookOpen className="h-4 w-4 inline mr-2" />
              Nombre del Curso
            </label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.nombre ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Nombre del curso"
            />
            {errors.nombre && <p className="text-red-500 text-sm mt-1">{errors.nombre}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Hash className="h-4 w-4 inline mr-2" />
              Código del Curso
            </label>
            <input
              type="text"
              name="codigo"
              value={formData.codigo}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.codigo ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="CS301"
            />
            {errors.codigo && <p className="text-red-500 text-sm mt-1">{errors.codigo}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Building2 className="h-4 w-4 inline mr-2" />
              Departamento
            </label>
            <select
              name="departamento"
              value={formData.departamento}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.departamento ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Seleccionar departamento</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
            {errors.departamento && <p className="text-red-500 text-sm mt-1">{errors.departamento}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <User className="h-4 w-4 inline mr-2" />
              Profesor
            </label>
            <select
              name="profesorId"
              value={formData.profesorId}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.profesorId ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Seleccionar profesor</option>
              {profesores.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            {errors.profesorId && <p className="text-red-500 text-sm mt-1">{errors.profesorId}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Créditos
            </label>
            <select
              name="creditos"
              value={formData.creditos}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {[1,2,3,4,5,6,7,8].map(credit => (
                <option key={credit} value={credit}>{credit} créditos</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Capacidad
            </label>
            <input
              type="number"
              name="capacidad"
              value={formData.capacidad}
              onChange={handleInputChange}
              min="1"
              max="100"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Estado
            </label>
            <select
              name="estado"
              value={formData.estado}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Horario
          </label>
          <input
            type="text"
            name="horario"
            value={formData.horario}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Lunes y Miércoles 08:00-10:00"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Descripción
          </label>
          <textarea
            name="descripcion"
            value={formData.descripcion}
            onChange={handleInputChange}
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Descripción del curso..."
          />
        </div>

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
            {mode === 'create' ? 'Crear Curso' : 'Guardar Cambios'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default CourseForm;

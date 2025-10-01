import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { 
  GraduationCap, 
  Users, 
  BookOpen, 
  Building2, 
  Receipt, 
  DollarSign, 
  FileText,
  BarChart3,
  Home,
  Shield
} from 'lucide-react';

interface NavItemProps {
  icon: React.ReactNode;
  text: string;
  active: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, text, active, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center space-x-3 w-full p-3 rounded-xl transition-all duration-200 ${
      active
        ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg transform scale-105'
        : 'hover:bg-gray-100 text-gray-700 hover:text-gray-900 hover:transform hover:scale-102'
    }`}
  >
    <div className={`${active ? 'text-white' : 'text-gray-500'}`}>
      {icon}
    </div>
    <span className="font-medium text-sm">{text}</span>
  </button>
);

interface NavbarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, onSectionChange }) => {
  const { user, hasPermission, hasRole } = useAuth();

  // Filtrar navegación según permisos
  const getVisibleNavItems = () => {
    const academicItems = [
      { id: 'students', icon: <Users className="h-5 w-5" />, text: 'Estudiantes', permission: 'students' },
      { id: 'professors', icon: <Users className="h-5 w-5" />, text: 'Profesores', permission: 'professors' },
      { id: 'courses', icon: <BookOpen className="h-5 w-5" />, text: 'Cursos', permission: 'courses' },
      { id: 'departments', icon: <Building2 className="h-5 w-5" />, text: 'Departamentos', permission: 'departments' },
      { id: 'grades', icon: <FileText className="h-5 w-5" />, text: 'Calificaciones', permission: 'grades' }
    ];

    const financialItems = [
      { id: 'payments', icon: <Receipt className="h-5 w-5" />, text: 'Pagos de Cuotas', permission: 'payments' },
      { id: 'accounting', icon: <DollarSign className="h-5 w-5" />, text: 'Contabilidad', permission: 'accounting' },
      { id: 'reports', icon: <BarChart3 className="h-5 w-5" />, text: 'Informes', permission: 'reports' }
    ];

    return {
      academic: academicItems.filter(item => hasPermission(item.permission) || hasPermission(item.permission + '_read')),
      financial: financialItems.filter(item => hasPermission(item.permission) || hasPermission(item.permission + '_read'))
    };
  };

  const visibleItems = getVisibleNavItems();

  return (
    <nav className="bg-white h-screen w-72 p-6 border-r border-gray-200 shadow-sm">
      <div className="flex items-center space-x-3 mb-8 px-2">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-2 rounded-xl">
          <GraduationCap className="h-8 w-8 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-800">EduAdmin</h1>
          <p className="text-xs text-gray-500">Sistema Educativo</p>
          <p className="text-xs text-blue-600 font-medium mt-1">{user?.name}</p>
        </div>
      </div>
      
      <div className="space-y-6">
        {/* Principal */}
        <div>
          <h2 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Principal
          </h2>
          <div className="space-y-2">
            <NavItem
              icon={<Home className="h-5 w-5" />}
              text="Dashboard"
              active={activeSection === 'dashboard'}
              onClick={() => onSectionChange('dashboard')}
            />
          </div>
        </div>

        {/* Gestión Académica */}
        {visibleItems.academic.length > 0 && (
          <div>
            <h2 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Gestión Académica
            </h2>
            <div className="space-y-2">
              {visibleItems.academic.map(item => (
                <NavItem
                  key={item.id}
                  icon={item.icon}
                  text={item.text}
                  active={activeSection === item.id}
                  onClick={() => onSectionChange(item.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Gestión Financiera */}
        {visibleItems.financial.length > 0 && (
          <div>
            <h2 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Gestión Financiera
            </h2>
            <div className="space-y-2">
              {visibleItems.financial.map(item => (
                <NavItem
                  key={item.id}
                  icon={item.icon}
                  text={item.text}
                  active={activeSection === item.id}
                  onClick={() => onSectionChange(item.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Administración (solo Admin) */}
        {hasRole('admin') && (
          <div>
            <h2 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Administración
            </h2>
            <div className="space-y-2">
              <NavItem
                icon={<Shield className="h-5 w-5" />}
                text="Usuarios"
                active={activeSection === 'users'}
                onClick={() => onSectionChange('users')}
              />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

import React, { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import LoginForm from './components/auth/LoginForm';
import ProtectedRoute from './components/common/ProtectedRoute';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import AccountingDashboard from './components/accounting/AccountingDashboard';
import PaymentsDashboard from './components/payments/PaymentsDashboard';
import GradesDashboard from './components/grades/GradesDashboard';
import MonthlyReportsDashboard from './components/reports/MonthlyReportsDashboard';
import StudentsDashboard from './components/academic/StudentsDashboard';
import UsersDashboard from './components/auth/UsersDashboard';

import ProfessorsDashboard from './components/academic/ProfessorsDashboard';
import CoursesDashboard from './components/academic/CoursesDashboard';
import DepartmentsDashboard from './components/academic/DepartmentsDashboard';
import UserRoleManager from './components/common/UserRoleManager';
import ActivityLog from './components/common/ActivityLog';
import StudentPortal from './components/student/StudentPortal';
import { Bell, Settings, User, Shield, Activity } from 'lucide-react';

import { Notification, Activity as ActivityType } from './types';

function App() {
  const { isAuthenticated, user, login, logout, loading, error } = useAuth();
  const [activeSection, setActiveSection] = useState('dashboard');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showRoleManager, setShowRoleManager] = useState(false);
  const [showActivityLog, setShowActivityLog] = useState(false);

  // Mock activities - moved before conditional return
  const [activities, setActivities] = useState<ActivityType[]>([
    {
      id: '1',
      type: 'create',
      entity: 'student',
      description: 'Nuevo estudiante registrado: Ana García',
      userId: '1',
      userName: 'Administrador',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
    },
    {
      id: '2',
      type: 'payment',
      entity: 'payment',
      description: 'Pago procesado: $1,200 - Carlos López',
      userId: '1',
      userName: 'Administrador',
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000)
    },
    {
      id: '3',
      type: 'update',
      entity: 'course',
      description: 'Curso actualizado: Programación Avanzada',
      userId: '1',
      userName: 'Administrador',
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000)
    }
  ]);

  // Show login form if not authenticated
  if (!isAuthenticated) {
    return <LoginForm onLogin={login} loading={loading} error={error} />;
  }

  // Show student portal for student users
  if (user?.role === 'student') {
    return <StudentPortal />;
  }

  // Mock notifications
  const notifications: Notification[] = [
    {
      id: 1,
      title: 'Nuevo Pago Registrado',
      message: 'Se ha registrado el pago de la cuota de Marzo',
      type: 'success',
      date: '2024-03-15',
    },
    {
      id: 2,
      title: 'Calificaciones Pendientes',
      message: 'Hay calificaciones pendientes por registrar',
      type: 'warning',
      date: '2024-03-14',
    },
    {
      id: 3,
      title: 'Informe Mensual',
      message: 'El informe de Febrero está disponible',
      type: 'info',
      date: '2024-03-13',
      read: false
    },
  ];

  const handleUpdateUserRole = (userId: string, role: string, permissions: string[]) => {
    // This would typically make an API call to update the user role
    console.log('Update user role:', { userId, role, permissions });
    // Here you would typically make an API call to update the user role
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar activeSection={activeSection} onSectionChange={setActiveSection} />
      
      <main className="flex-1 overflow-hidden">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Sistema de Administración Educativa
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Gestión integral para instituciones educativas
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Bell className="h-6 w-6" />
                  {notifications.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {notifications.length}
                    </span>
                  )}
                </button>
                
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-lg border border-gray-200 z-50">
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-800">Notificaciones</h3>
                        <button className="text-sm text-blue-600 hover:text-blue-700">
                          Marcar todas como leídas
                        </button>
                      </div>
                      <div className="space-y-3 max-h-80 overflow-y-auto">
                        {notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`p-4 rounded-lg border-l-4 ${
                              notification.type === 'success'
                                ? 'bg-green-50 border-green-400'
                                : notification.type === 'warning'
                                ? 'bg-yellow-50 border-yellow-400'
                                : 'bg-blue-50 border-blue-400'
                            }`}
                          >
                            <p className="font-medium text-gray-800">{notification.title}</p>
                            <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                            <p className="text-xs text-gray-500 mt-2">{notification.date}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Settings */}
              <div className="relative">
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Settings className="h-6 w-6" />
                </button>

                {showSettings && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-200 z-50">
                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">Configuración del Sistema</h3>
                      <div className="space-y-2">
                        <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg flex items-center">
                          <User className="h-4 w-4 mr-3" />
                          Perfil de Usuario
                        </button>
                        <button 
                          onClick={() => {
                            setShowRoleManager(true);
                            setShowSettings(false);
                          }}
                          className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg flex items-center"
                        >
                          <Shield className="h-4 w-4 mr-3" />
                          Gestión de Roles
                        </button>
                        <button 
                          onClick={() => {
                            setShowActivityLog(true);
                            setShowSettings(false);
                          }}
                          className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg flex items-center"
                        >
                          <Activity className="h-4 w-4 mr-3" />
                          Registro de Actividades
                        </button>
                        <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg flex items-center">
                          <Settings className="h-4 w-4 mr-3" />
                          Preferencias
                        </button>
                        <hr className="my-2" />
                        <button 
                          onClick={logout}
                          className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg"
                        >
                          Cerrar Sesión
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* User Avatar */}
              <div className="flex items-center space-x-3 pl-4 border-l border-gray-200">
                <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-medium text-sm">
                    {user?.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="hidden lg:block">
                  <p className="text-sm font-medium text-gray-800">{user?.name}</p>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 overflow-y-auto h-[calc(100vh-88px)]">
          {activeSection === 'dashboard' && (
            <Dashboard />
          )}
          {activeSection === 'students' && (
            <ProtectedRoute requiredPermission="students">
              <StudentsDashboard />
            </ProtectedRoute>
          )}
          {activeSection === 'professors' && (
            <ProtectedRoute requiredPermission="professors">
              <ProfessorsDashboard />
            </ProtectedRoute>
          )}
          {activeSection === 'courses' && (
            <ProtectedRoute requiredPermission="courses">
              <CoursesDashboard />
            </ProtectedRoute>
          )}
          {activeSection === 'departments' && (
            <ProtectedRoute requiredPermission="departments">
              <DepartmentsDashboard />
            </ProtectedRoute>
          )}
          {activeSection === 'accounting' && (
            <ProtectedRoute requiredPermission="accounting">
              <AccountingDashboard />
            </ProtectedRoute>
          )}
          {activeSection === 'payments' && (
            <ProtectedRoute requiredPermission="payments">
              <PaymentsDashboard />
            </ProtectedRoute>
          )}
          {activeSection === 'grades' && (
            <ProtectedRoute requiredPermission="grades">
              <GradesDashboard />
            </ProtectedRoute>
          )}
          {activeSection === 'reports' && (
            <ProtectedRoute requiredPermission="reports">
              <MonthlyReportsDashboard />
            </ProtectedRoute>
          )}
        </div>
      </main>

      {/* Role Manager Modal */}
      <UserRoleManager
        isOpen={showRoleManager}
        onClose={() => setShowRoleManager(false)}
        currentUser={user}
        onUpdateRole={handleUpdateUserRole}
      />

      {/* Activity Log Modal */}
      {showActivityLog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-800">Registro de Actividades del Sistema</h2>
                <button
                  onClick={() => setShowActivityLog(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Settings className="h-6 w-6 text-gray-500" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <ActivityLog activities={activities} />
            </div>
          </div>
        </div>
      )}

      {activeSection === 'users' && (
  <ProtectedRoute requiredPermission="users">
    <UsersDashboard />
  </ProtectedRoute>
)}

    </div>
  );
}

export default App;
import React from 'react';
import { Users, GraduationCap, BookOpen, Building2, TrendingUp, Calendar, AlertCircle } from 'lucide-react';

interface StatCardProps {
  title: string;
  count: number;
  icon: React.ReactNode;
  trend?: number;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, count, icon, trend, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500 mb-1">{title}</p>
        <p className="text-3xl font-bold text-gray-900">{count.toLocaleString()}</p>
        {trend && (
          <div className="flex items-center mt-2">
            <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-sm text-green-600">+{trend}% este mes</span>
          </div>
        )}
      </div>
      <div className={`p-3 rounded-xl ${color}`}>
        {icon}
      </div>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  const stats = {
    students: 1250,
    professors: 85,
    courses: 120,
    departments: 8,
  };

  const recentActivities = [
    {
      id: 1,
      type: 'student',
      message: 'Nuevo estudiante registrado: Ana García',
      time: 'Hace 2 horas',
      icon: <Users className="h-4 w-4" />,
    },
    {
      id: 2,
      type: 'payment',
      message: 'Pago procesado: $1,200 - Carlos López',
      time: 'Hace 3 horas',
      icon: <TrendingUp className="h-4 w-4" />,
    },
    {
      id: 3,
      type: 'course',
      message: 'Nuevo curso creado: Programación Avanzada',
      time: 'Hace 5 horas',
      icon: <BookOpen className="h-4 w-4" />,
    },
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Inicio de Semestre',
      date: '15 de Marzo, 2024',
      type: 'academic',
    },
    {
      id: 2,
      title: 'Período de Inscripción',
      date: '1 - 10 de Marzo, 2024',
      type: 'registration',
    },
    {
      id: 3,
      title: 'Reunión de Profesores',
      date: '20 de Marzo, 2024',
      type: 'meeting',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Panel de Control</h2>
        <p className="text-gray-600">Resumen general del sistema educativo</p>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Estudiantes"
          count={stats.students}
          icon={<Users className="h-6 w-6 text-white" />}
          trend={5}
          color="bg-gradient-to-r from-blue-500 to-blue-600"
        />
        <StatCard
          title="Profesores"
          count={stats.professors}
          icon={<GraduationCap className="h-6 w-6 text-white" />}
          trend={2}
          color="bg-gradient-to-r from-green-500 to-green-600"
        />
        <StatCard
          title="Cursos"
          count={stats.courses}
          icon={<BookOpen className="h-6 w-6 text-white" />}
          trend={8}
          color="bg-gradient-to-r from-purple-500 to-purple-600"
        />
        <StatCard
          title="Departamentos"
          count={stats.departments}
          icon={<Building2 className="h-6 w-6 text-white" />}
          color="bg-gradient-to-r from-orange-500 to-orange-600"
        />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activities */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-xl font-semibold text-gray-800">Actividad Reciente</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      {activity.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-800">{activity.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Events */}
        <div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-xl font-semibold text-gray-800 flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Próximos Eventos
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="p-4 border border-gray-200 rounded-lg">
                    <p className="font-medium text-gray-800">{event.title}</p>
                    <p className="text-sm text-gray-500 mt-1">{event.date}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 mt-6">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-xl font-semibold text-gray-800">Acciones Rápidas</h3>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                <button className="w-full text-left p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                  <span className="text-sm font-medium text-blue-700">Registrar Nuevo Estudiante</span>
                </button>
                <button className="w-full text-left p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
                  <span className="text-sm font-medium text-green-700">Procesar Pago</span>
                </button>
                <button className="w-full text-left p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
                  <span className="text-sm font-medium text-purple-700">Generar Informe</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Department Overview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-xl font-semibold text-gray-800">Resumen por Departamentos</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold text-gray-800">Ingeniería</h4>
              <p className="text-2xl font-bold text-blue-600 mt-2">450</p>
              <p className="text-sm text-gray-500">estudiantes</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold text-gray-800">Ciencias</h4>
              <p className="text-2xl font-bold text-green-600 mt-2">380</p>
              <p className="text-sm text-gray-500">estudiantes</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold text-gray-800">Medicina</h4>
              <p className="text-2xl font-bold text-purple-600 mt-2">320</p>
              <p className="text-sm text-gray-500">estudiantes</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold text-gray-800">Humanidades</h4>
              <p className="text-2xl font-bold text-orange-600 mt-2">100</p>
              <p className="text-sm text-gray-500">estudiantes</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
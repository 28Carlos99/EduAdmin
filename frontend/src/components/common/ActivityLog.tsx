import React from 'react';
import { Clock, User, Plus, Edit, Trash2, DollarSign, Award } from 'lucide-react';

interface ActivityLogProps {
  activities: any[];
  className?: string;
}

const ActivityLog: React.FC<ActivityLogProps> = ({ activities, className = '' }) => {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'create':
        return <Plus className="h-4 w-4 text-green-600" />;
      case 'update':
        return <Edit className="h-4 w-4 text-blue-600" />;
      case 'delete':
        return <Trash2 className="h-4 w-4 text-red-600" />;
      case 'payment':
        return <DollarSign className="h-4 w-4 text-green-600" />;
      case 'grade':
        return <Award className="h-4 w-4 text-purple-600" />;
      default:
        return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'create':
        return 'bg-green-100';
      case 'update':
        return 'bg-blue-100';
      case 'delete':
        return 'bg-red-100';
      case 'payment':
        return 'bg-green-100';
      case 'grade':
        return 'bg-purple-100';
      default:
        return 'bg-gray-100';
    }
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-100 ${className}`}>
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-xl font-semibold text-gray-800 flex items-center">
          <Clock className="h-5 w-5 mr-2" />
          Registro de Actividades
        </h3>
      </div>
      <div className="p-6">
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-4">
              <div className={`p-2 rounded-lg ${getActivityColor(activity.type)}`}>
                {getActivityIcon(activity.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800">{activity.description}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <User className="h-3 w-3 text-gray-400" />
                  <span className="text-xs text-gray-500">{activity.userName}</span>
                  <span className="text-xs text-gray-400">•</span>
                  <span className="text-xs text-gray-500">
                    {new Date(activity.timestamp).toLocaleString('es-PY')}
                  </span>
                </div>
              </div>
            </div>
          ))}
          {activities.length === 0 && (
            <div className="text-center py-8">
              <Clock className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No hay actividades recientes</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ActivityLog;
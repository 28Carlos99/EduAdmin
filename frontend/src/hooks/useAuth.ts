import { useState, useEffect } from 'react';
import { User, AuthState } from '../types';

// Mock users database
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Administrador Principal',
    email: 'admin@universidad.edu',
    username: 'admin',
    password: 'admin123',
    role: 'admin',
    permissions: ['all'],
    isActive: true,
    createdAt: new Date('2024-01-01'),
    lastLogin: new Date()
  },
  {
    id: '2',
    name: 'Coordinador Académico',
    email: 'academico@universidad.edu',
    username: 'academico',
    password: 'acad123',
    role: 'academic',
    permissions: ['students', 'professors', 'courses', 'departments', 'grades'],
    isActive: true,
    createdAt: new Date('2024-01-01'),
    lastLogin: new Date()
  },
  {
    id: '3',
    name: 'Coordinador Financiero',
    email: 'financiero@universidad.edu',
    username: 'financiero',
    password: 'fin123',
    role: 'financial',
    permissions: ['payments', 'accounting', 'reports'],
    isActive: true,
    createdAt: new Date('2024-01-01'),
    lastLogin: new Date()
  },
  {
    id: '5',
    name: 'Ana García',
    email: 'ana.garcia@universidad.edu',
    username: 'estudiante',
    password: 'est123',
    role: 'student',
    permissions: ['student_portal'],
    isActive: true,
    createdAt: new Date('2024-01-01'),
    lastLogin: new Date()
  },
  // --- Usuarios Estudiantes (44) ---
{
  id: '8',
  name: 'Antell Rios, Yeni Soledad',
  email: 'estudiante8@universidad.edu',
  username: '5701508',
  password: '5701508',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '9',
  name: 'Avalos Ovelar, Nilce María',
  email: 'estudiante9@universidad.edu',
  username: '4765499',
  password: '4765499',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '10',
  name: 'Aveiro Davalos, Almir Aaron Emmanuel',
  email: 'estudiante10@universidad.edu',
  username: '4961222',
  password: '4961222',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '11',
  name: 'Aveiro Sanchez, Ramón Concepción',
  email: 'estudiante11@universidad.edu',
  username: '1759149',
  password: '1759149',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '12',
  name: 'Balbuena Rolón, Victor Manuel',
  email: 'estudiante12@universidad.edu',
  username: '3659987',
  password: '3659987',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '13',
  name: 'Barreto Susana Concepción',
  email: 'estudiante13@universidad.edu',
  username: '3844464',
  password: '3844464',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '14',
  name: 'Caceres Ortiz, Richar Miguel',
  email: 'estudiante14@universidad.edu',
  username: '5483419',
  password: '5483419',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '15',
  name: 'Cáceres Estigarribia, Derlis José',
  email: 'estudiante15@universidad.edu',
  username: '6379383',
  password: '6379383',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '16',
  name: 'Cabrera Mereles, Lilian',
  email: 'estudiante16@universidad.edu',
  username: '5082775',
  password: '5082775',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '17',
  name: 'Castillo, Cipriana',
  email: 'estudiante17@universidad.edu',
  username: '2006701',
  password: '2006701',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '18',
  name: 'Díaz Gauto, Rodrigo Haltemar',
  email: 'estudiante18@universidad.edu',
  username: '7796509',
  password: '7796509',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '19',
  name: 'Encina Ortiz, Juan Daniel',
  email: 'estudiante19@universidad.edu',
  username: '3701284',
  password: '3701284',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '20',
  name: 'Ferreira Gonzalez, Luis Alfredo',
  email: 'estudiante20@universidad.edu',
  username: '8184945',
  password: '8184945',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '21',
  name: 'Fernandez Roa, Irma Beatriz',
  email: 'estudiante21@universidad.edu',
  username: '5295301',
  password: '5295301',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '22',
  name: 'Fariña Päez, Raquel',
  email: 'estudiante22@universidad.edu',
  username: '5667465',
  password: '5667465',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '23',
  name: 'Galeano, Gloria Graciela',
  email: 'estudiante23@universidad.edu',
  username: '4848335',
  password: '4848335',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '24',
  name: 'Garcete Aguilar, María Guadalupe',
  email: 'estudiante24@universidad.edu',
  username: '6218752',
  password: '6218752',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '25',
  name: 'Gini Saucedo, Zunilda Noelia',
  email: 'estudiante25@universidad.edu',
  username: '6899063',
  password: '6899063',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '26',
  name: 'Lezcano Fernandez, Rosmary Jazmin',
  email: 'estudiante26@universidad.edu',
  username: '7414787',
  password: '7414787',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '27',
  name: 'López, Liz Mariana',
  email: 'estudiante27@universidad.edu',
  username: '6305943',
  password: '6305943',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '28',
  name: 'Martinez Saucedo, Karen Beatriz',
  email: 'estudiante28@universidad.edu',
  username: '6694680',
  password: '6694680',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '29',
  name: 'Meza Chavez, Pablo Andrés',
  email: 'estudiante29@universidad.edu',
  username: '6000531',
  password: '6000531',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '30',
  name: 'Nuñez Aveiro, Jorge Antonio',
  email: 'estudiante30@universidad.edu',
  username: '2081604',
  password: '2081604',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '31',
  name: 'Ortiz Zaracho, Noelia',
  email: 'estudiante31@universidad.edu',
  username: '4723713',
  password: '4723713',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '32',
  name: 'Ojeda Varela, Yessica Mabel',
  email: 'estudiante32@universidad.edu',
  username: '6537589',
  password: '6537589',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '33',
  name: 'Ovelar de Ruiz, Mirna Sulli',
  email: 'estudiante33@universidad.edu',
  username: '1054699',
  password: '1054699',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '34',
  name: 'Paredes Gomez, Lidia Ariela',
  email: 'estudiante34@universidad.edu',
  username: '6056771',
  password: '6056771',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '35',
  name: 'Pintos Rios, Ever Joel',
  email: 'estudiante35@universidad.edu',
  username: '7426294',
  password: '7426294',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '36',
  name: 'Portillo Gimenez, Robert Rodrigo',
  email: 'estudiante36@universidad.edu',
  username: '7051710',
  password: '7051710',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '37',
  name: 'Ramirez López, Jose Rodolfo',
  email: 'estudiante37@universidad.edu',
  username: '5870101',
  password: '5870101',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '38',
  name: 'Ramirez Fernando',
  email: 'estudiante38@universidad.edu',
  username: '6269303',
  password: '6269303',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '39',
  name: 'Rios de Velazquez, Cecilia',
  email: 'estudiante39@universidad.edu',
  username: '2018896',
  password: '2018896',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '40',
  name: 'Rios Mujica, Patricia',
  email: 'estudiante40@universidad.edu',
  username: '3230436',
  password: '3230436',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '41',
  name: 'Riquelme Galeano, María de los Angeles',
  email: 'estudiante41@universidad.edu',
  username: '6348583',
  password: '6348583',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '42',
  name: 'Roman Rojas, Reinaldo',
  email: 'estudiante42@universidad.edu',
  username: '8092721',
  password: '8092721',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '43',
  name: 'Roman Rojas, Deisy Soledad',
  email: 'estudiante43@universidad.edu',
  username: '81860063',
  password: '81860063',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '44',
  name: 'Ruiz Nuñez, Raquel Liliane',
  email: 'estudiante44@universidad.edu',
  username: '4391623',
  password: '4391623',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '45',
  name: 'Sanabria Cañete, Sara Trinidad',
  email: 'estudiante45@universidad.edu',
  username: '5620639',
  password: '5620639',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '46',
  name: 'Servian Vazquez, Rolando',
  email: 'estudiante46@universidad.edu',
  username: '5133908',
  password: '5133908',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '47',
  name: 'Sosa Torres Myrian Karina',
  email: 'estudiante47@universidad.edu',
  username: '3368066',
  password: '3368066',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '48',
  name: 'Vazquez Delgadillo, Cinthia Carolina',
  email: 'estudiante48@universidad.edu',
  username: '2331330',
  password: '2331330',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '49',
  name: 'Vazquez Rolando Fermin',
  email: 'estudiante49@universidad.edu',
  username: '5133908',
  password: '5133908',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '50',
  name: 'Velazquez Cristaldo, Yohana Araceli',
  email: 'estudiante50@universidad.edu',
  username: '5686169',
  password: '5686169',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
{
  id: '51',
  name: 'Viana Estigarribia, David',
  email: 'estudiante51@universidad.edu',
  username: '6241824',
  password: '6241824',
  role: 'student',
  permissions: ['student_portal'],
  isActive: true,
  createdAt: new Date('2024-01-01'),
  lastLogin: new Date()
},
   {
    id: '6',
    name: 'Ana Prueba',
    email: 'ana.garcia@universidad.edu',
    username: 'estudiante1',
    password: 'est123',
    role: 'student',
    permissions: ['student_portal'],
    isActive: true,
    createdAt: new Date('2024-01-01'),
    lastLogin: new Date()
  },
  {
    id: '4',
    name: 'Secretario General',
    email: 'secretario@universidad.edu',
    username: 'secretario',
    password: 'sec123',
    role: 'secretary',
    permissions: ['students_read', 'courses_read', 'payments_read'],
    isActive: true,
    createdAt: new Date('2024-01-01'),
    lastLogin: new Date()
  }
];

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    loading: false,
    error: null
  });

  // Check for existing session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('eduadmin_user');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        setAuthState({
          isAuthenticated: true,
          user,
          loading: false,
          error: null
        });
      } catch (error) {
        localStorage.removeItem('eduadmin_user');
      }
    }
  }, []);

  const login = async (username: string, password: string): Promise<void> => {
    setAuthState(prev => ({ ...prev, loading: true, error: null }));

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Find user in mock database
      const user = mockUsers.find(u => u.username === username && u.password === password);

      if (!user) {
        throw new Error('Credenciales inválidas. Verifica tu usuario y contraseña.');
      }

      if (!user.isActive) {
        throw new Error('Tu cuenta está desactivada. Contacta al administrador.');
      }

      // Update last login
      user.lastLogin = new Date();

      // Remove password from user object for security
      const { password: _, ...userWithoutPassword } = user;

      // Save to localStorage
      localStorage.setItem('eduadmin_user', JSON.stringify(userWithoutPassword));

      setAuthState({
        isAuthenticated: true,
        user: userWithoutPassword,
        loading: false,
        error: null
      });
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Error de autenticación'
      }));
    }
  };

  const logout = () => {
    localStorage.removeItem('eduadmin_user');
    setAuthState({
      isAuthenticated: false,
      user: null,
      loading: false,
      error: null
    });
  };

  const hasPermission = (permission: string): boolean => {
    if (!authState.user) return false;
    if (authState.user.permissions.includes('all')) return true;
    return authState.user.permissions.includes(permission);
  };

  const hasRole = (role: string): boolean => {
    return authState.user?.role === role;
  };

  return {
    ...authState,
    login,
    logout,
    hasPermission,
    hasRole
  };
};
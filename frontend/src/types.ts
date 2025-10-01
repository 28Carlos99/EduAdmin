export interface Estudiante {
  id: number;
  name: string;
  email: string;
  enrollmentNumber: string;
  department?: string;
  semester?: number;
  phone?: string;
  address?: string;
  birthDate?: string;
  emergencyContact?: string;
  emergencyPhone?: string;
  status?: string;
}

export interface Profesor {
  id: number;
  name: string;             // 👈 ahora coincide con formData.name
  email: string;
  department: string;
  specialization: string;
  phone?: string;
  address?: string;
  hireDate?: string | null;
  salary?: string | null;
  status: string;
}


export interface Curso {
  id: number;
  nombre: string;
  codigo: string;
  departamento: string;
  creditos: number;
  capacidad: number;
  horario: string;
  estado: string;
  descripcion?: string;

  profesor?: Profesor; // 👈 ya usa el tipo ajustado
}

// src/types/index.ts
export interface Department {
  id: number;        // 👈 en el back es PrimaryGeneratedColumn (number, no uuid)
  name: string;      // nombre del departamento
  head: string;      // director del departamento
  status: string;    // "active" | "inactive"
}


export interface Payment {
  id: number;
  enrollmentNumber: string;
  student: {
    id: number;
    name: string;
    email?: string;
  };
  course?: {
    id: number;
    nombre: string;
  };
  month: string;
  year: string;
  amount: number;
  paymentDate: string;
  paymentMethod: string;
  reference?: string;
  notes?: string;
  status: string;
  createdAt: string;
}


export interface Grade {
  id: number;
  studentId: number;
  studentName: string;
  courseId: number;
  courseName: string;
  score: number;
  term: string;
  date: string;
  observations?: string;
}



export interface AccountingEntry {
  id: string;
  date: Date;
  concept: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  reference?: string;
}

export interface MonthlyReport {
  id: string;
  month: number;
  year: number;
  totalIncome: number;
  totalExpenses: number;
  studentCount: number;
  paymentCollection: number;
  pendingPayments: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  username: string;
  password?: string;
  role: 'admin' | 'academic' | 'financial' | 'secretary' | 'student';
  avatar?: string;
  permissions: string[];
  lastLogin?: Date;
  isActive: boolean;
  createdAt: Date;
}

export interface Notification {
  id: number;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  date: string;
  read: boolean;
  userId?: string;
}

export interface Activity {
  id: string;
  type: 'create' | 'update' | 'delete' | 'payment' | 'grade';
  entity: string;
  description: string;
  userId: string;
  userName: string;
  timestamp: Date;
}

export interface LoginFormProps {
  onLogin: (username: string, password: string) => Promise<void>;
  loading: boolean;
  error: string | null;
}



export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
  error: string | null;
}
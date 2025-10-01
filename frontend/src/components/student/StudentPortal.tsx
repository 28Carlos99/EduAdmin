import React, { useState } from 'react';
import { 
  DollarSign, Award, CreditCard, 
  CheckCircle, Clock, AlertCircle, Download, LogOut 
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth'; // 👈 Importa el hook

interface Grade {
  id: string;
  subject: string;
  grade: number;
  date: string;
  term: string;
  status: 'approved' | 'failed' | 'pending';
  professor: string;
}

interface Payment {
  id: string;
  month: string;
  year: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
  paymentDate?: string;
  paymentMethod?: string;
}

// 📌 Notas simuladas
const mockGrades: Record<string, Grade[]> = {
  "5701508": [
    {
      "id": "5701508",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5701508",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5701508",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5701508",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5701508",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5701508",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5701508",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 3,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5701508",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "4765499": [
    {
      "id": "4765499",
      "subject": "LOGICA JURIDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "4765499",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "4765499",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "4765499",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "4765499",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "4765499",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "4765499",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "4765499",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "4961222": [
    {
      "id": "4961222",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "4961222",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "4961222",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "4961222",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "4961222",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "4961222",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "4961222",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "4961222",
      "subject": "SEMINARIO I",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    }
  ],
  "1759149": [
    {
      "id": "1759149",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "1759149",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "1759149",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "1759149",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "1759149",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "1759149",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "1759149",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "1759149",
      "subject": "SEMINARIO I",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    }
  ],
  "3659987": [
    {
      "id": "3659987",
      "subject": "LOGICA JURIDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "3659987",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "3659987",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "3659987",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "3659987",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "3659987",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "3659987",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "3659987",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "3844464": [
    {
      "id": "3844464",
      "subject": "LOGICA JURIDICA",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "3844464",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "3844464",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "3844464",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "3844464",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "3844464",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "3844464",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "3844464",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "5483419": [
    {
      "id": "5483419",
      "subject": "LOGICA JURIDICA",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5483419",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5483419",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5483419",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5483419",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5483419",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5483419",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5483419",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "6379383": [
    {
      "id": "6379383",
      "subject": "LOGICA JURIDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6379383",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6379383",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6379383",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6379383",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6379383",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6379383",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6379383",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "5082775": [
    {
      "id": "5082775",
      "subject": "LOGICA JURIDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5082775",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5082775",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5082775",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5082775",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5082775",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5082775",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5082775",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "2006701": [
    {
      "id": "2006701",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "2006701",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "2006701",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "2006701",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 3,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "2006701",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "2006701",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "2006701",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "2006701",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "7796509": [
    {
      "id": "7796509",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "7796509",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "7796509",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "7796509",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "7796509",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "7796509",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "7796509",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "7796509",
      "subject": "SEMINARIO I",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    }
  ],
  "3701284": [
    {
      "id": "3701284",
      "subject": "LOGICA JURIDICA",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "3701284",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "3701284",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "3701284",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "3701284",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "3701284",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "3701284",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "3701284",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "8184945": [
    {
      "id": "8184945",
      "subject": "LOGICA JURIDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "8184945",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "8184945",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "8184945",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "8184945",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "8184945",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "8184945",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "8184945",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "5295301": [
    {
      "id": "5295301",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5295301",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5295301",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5295301",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5295301",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5295301",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5295301",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5295301",
      "subject": "SEMINARIO I",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    }
  ],
  "5667465": [
    {
      "id": "5667465",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5667465",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5667465",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5667465",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5667465",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5667465",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5667465",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5667465",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "4848335": [
    {
      "id": "4848335",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "4848335",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "4848335",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "4848335",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 3,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "4848335",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "4848335",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "4848335",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "4848335",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "6218752": [
    {
      "id": "6218752",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6218752",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6218752",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6218752",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6218752",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6218752",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6218752",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6218752",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "6899063": [
    {
      "id": "6899063",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6899063",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6899063",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6899063",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 3,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6899063",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6899063",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6899063",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 3,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6899063",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "7414787": [
    {
      "id": "7414787",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "7414787",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "7414787",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "7414787",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "7414787",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "7414787",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "7414787",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "7414787",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "6305943": [
    {
      "id": "6305943",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6305943",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6305943",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6305943",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6305943",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6305943",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6305943",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6305943",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "6694680": [
    {
      "id": "6694680",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6694680",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6694680",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6694680",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 3,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6694680",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6694680",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6694680",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6694680",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "6000531": [
    {
      "id": "6000531",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6000531",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6000531",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6000531",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 3,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6000531",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6000531",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6000531",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6000531",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "C. I. Nro.": [
    {
      "id": "C. I. Nro.",
      "subject": "LOGICA JURIDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "C. I. Nro.",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "C. I. Nro.",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "C. I. Nro.",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "C. I. Nro.",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "C. I. Nro.",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "C. I. Nro.",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "C. I. Nro.",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "2081604": [
    {
      "id": "2081604",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "2081604",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "2081604",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "2081604",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 3,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "2081604",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "2081604",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "2081604",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 3,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "2081604",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "4723713": [
    {
      "id": "4723713",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "4723713",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "4723713",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "4723713",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "4723713",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "4723713",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "4723713",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "4723713",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "6537589": [
    {
      "id": "6537589",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6537589",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6537589",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6537589",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6537589",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6537589",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6537589",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6537589",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "1054699": [
    {
      "id": "1054699",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "1054699",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "1054699",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "1054699",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "1054699",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "1054699",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "1054699",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "1054699",
      "subject": "SEMINARIO I",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    }
  ],
  "6056771": [
    {
      "id": "6056771",
      "subject": "LOGICA JURIDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6056771",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6056771",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6056771",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6056771",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6056771",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6056771",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6056771",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "7426294": [
    {
      "id": "7426294",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "7426294",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "7426294",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "7426294",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 3,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "7426294",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "7426294",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "7426294",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "7426294",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "7051710": [
    {
      "id": "7051710",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "7051710",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "7051710",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 3,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "7051710",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 3,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "7051710",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "7051710",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "7051710",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "7051710",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "5870101": [
    {
      "id": "5870101",
      "subject": "LOGICA JURIDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5870101",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5870101",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5870101",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5870101",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5870101",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5870101",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5870101",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "6269303": [
    {
      "id": "6269303",
      "subject": "LOGICA JURIDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6269303",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6269303",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6269303",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6269303",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6269303",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6269303",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6269303",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "2018896": [
    {
      "id": "2018896",
      "subject": "LOGICA JURIDICA",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "2018896",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "2018896",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "2018896",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "2018896",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "2018896",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "2018896",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "2018896",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "3230436": [
    {
      "id": "3230436",
      "subject": "LOGICA JURIDICA",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "3230436",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "3230436",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "3230436",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "3230436",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "3230436",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "3230436",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "3230436",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "6348583": [
    {
      "id": "6348583",
      "subject": "LOGICA JURIDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6348583",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6348583",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6348583",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6348583",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6348583",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6348583",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6348583",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "8092721": [
    {
      "id": "8092721",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "8092721",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "8092721",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "8092721",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "8092721",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "8092721",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "8092721",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "8092721",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "81860063": [
    {
      "id": "81860063",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "81860063",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "81860063",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "81860063",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "81860063",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "81860063",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "81860063",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "81860063",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "4391623": [
    {
      "id": "4391623",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "4391623",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "4391623",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 3,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "4391623",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 3,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "4391623",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "4391623",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "4391623",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "4391623",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "5620639": [
    {
      "id": "5620639",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5620639",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5620639",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5620639",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5620639",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5620639",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5620639",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5620639",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "5133908": [
    {
      "id": "5133908",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5133908",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5133908",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5133908",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5133908",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5133908",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5133908",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 3,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5133908",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5133908",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5133908",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5133908",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5133908",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5133908",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5133908",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5133908",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5133908",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "3368066": [
    {
      "id": "3368066",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "3368066",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "3368066",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "3368066",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "3368066",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "3368066",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "3368066",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "3368066",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "2331330": [
    {
      "id": "2331330",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "2331330",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "2331330",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "2331330",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "2331330",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "2331330",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "2331330",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "2331330",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "5686169": [
    {
      "id": "5686169",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5686169",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5686169",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5686169",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5686169",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5686169",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "5686169",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "5686169",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ],
  "6241824": [
    {
      "id": "6241824",
      "subject": "LOGICA JURIDICA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6241824",
      "subject": "INTRODUCCIÓN A LAS CIENCIAS JURÍDICAS I",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6241824",
      "subject": "PSICOLOGIA JURÍDICA",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6241824",
      "subject": "DERECHO CIVIL I (PERSONA Y FAMILIA)",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6241824",
      "subject": "COMUNICACIÓN ORAL Y ESCRITA EN LENGUA CASTELLANA",
      "grade": 5,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6241824",
      "subject": "METODOLOGÍA DE LA INVESTIGACIÓN",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    },
    {
      "id": "6241824",
      "subject": "CURSO TALLER DE DISCIPLINAS PROFESIONALES",
      "grade": 4,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "approved",
      "professor": "NULL"
    },
    {
      "id": "6241824",
      "subject": "SEMINARIO I",
      "grade": 0,
      "date": "2025-10-01",
      "term": "1er Parcial",
      "status": "failed",
      "professor": "NULL"
    }
  ]
};

// 📌 Pagos simulados
const mockPayments: Record<string, Payment[]> = {
  "5701508": [{ id: "1", month: "Marzo", year: "2025", amount: 1500000, dueDate: "2025-03-15", status: "paid", paymentDate: "2025-03-10", paymentMethod: "Transferencia" }],
  "4765499": [{ id: "1", month: "Marzo", year: "2025", amount: 1500000, dueDate: "2025-03-15", status: "pending" }],
  "4961222": [{ id: "1", month: "Abril", year: "2025", amount: 1500000, dueDate: "2025-04-15", status: "pending" }],
  "1759149": [{ id: "1", month: "Mayo", year: "2025", amount: 1500000, dueDate: "2025-05-15", status: "pending" }],
  "3659987": [{ id: "1", month: "Junio", year: "2025", amount: 1500000, dueDate: "2025-06-15", status: "pending" }],
  "3844464": [{ id: "1", month: "Julio", year: "2025", amount: 1500000, dueDate: "2025-07-15", status: "pending" }],
  "5483419": [{ id: "1", month: "Agosto", year: "2025", amount: 1500000, dueDate: "2025-08-15", status: "pending" }],
  "6379383": [{ id: "1", month: "Septiembre", year: "2025", amount: 1500000, dueDate: "2025-09-15", status: "paid", paymentDate: "2025-09-10", paymentMethod: "Efectivo" }],
  "5082775": [{ id: "1", month: "Octubre", year: "2025", amount: 1500000, dueDate: "2025-10-15", status: "pending" }],
  "2006701": [{ id: "1", month: "Noviembre", year: "2025", amount: 1500000, dueDate: "2025-11-15", status: "pending" }],
  "7796509": [{ id: "1", month: "Diciembre", year: "2025", amount: 1500000, dueDate: "2025-12-15", status: "pending" }],
  "3701284": [{ id: "1", month: "Enero", year: "2026", amount: 1500000, dueDate: "2026-01-15", status: "pending" }],
  "8184945": [{ id: "1", month: "Febrero", year: "2026", amount: 1500000, dueDate: "2026-02-15", status: "pending" }],
  "5295301": [{ id: "1", month: "Marzo", year: "2026", amount: 1500000, dueDate: "2026-03-15", status: "pending" }],
  "5667465": [{ id: "1", month: "Abril", year: "2026", amount: 1500000, dueDate: "2026-04-15", status: "pending" }],
  "4848335": [{ id: "1", month: "Mayo", year: "2026", amount: 1500000, dueDate: "2026-05-15", status: "pending" }],
  "6218752": [{ id: "1", month: "Junio", year: "2026", amount: 1500000, dueDate: "2026-06-15", status: "pending" }],
  "6899063": [{ id: "1", month: "Julio", year: "2026", amount: 1500000, dueDate: "2026-07-15", status: "pending" }],
  "7414787": [{ id: "1", month: "Agosto", year: "2026", amount: 1500000, dueDate: "2026-08-15", status: "pending" }],
  "6305943": [{ id: "1", month: "Septiembre", year: "2026", amount: 1500000, dueDate: "2026-09-15", status: "pending" }],
  "6694680": [{ id: "1", month: "Octubre", year: "2026", amount: 1500000, dueDate: "2026-10-15", status: "pending" }],
  "6000531": [{ id: "1", month: "Noviembre", year: "2026", amount: 1500000, dueDate: "2026-11-15", status: "pending" }],
  "2081604": [{ id: "1", month: "Diciembre", year: "2026", amount: 1500000, dueDate: "2026-12-15", status: "pending" }],
  "4723713": [{ id: "1", month: "Enero", year: "2027", amount: 1500000, dueDate: "2027-01-15", status: "pending" }],
  "6537589": [{ id: "1", month: "Febrero", year: "2027", amount: 1500000, dueDate: "2027-02-15", status: "pending" }],
  "1054699": [{ id: "1", month: "Marzo", year: "2027", amount: 1500000, dueDate: "2027-03-15", status: "pending" }],
  "6056771": [{ id: "1", month: "Abril", year: "2027", amount: 1500000, dueDate: "2027-04-15", status: "pending" }],
  "7426294": [{ id: "1", month: "Mayo", year: "2027", amount: 1500000, dueDate: "2027-05-15", status: "pending" }],
  "7051710": [{ id: "1", month: "Junio", year: "2027", amount: 1500000, dueDate: "2027-06-15", status: "pending" }],
  "5870101": [{ id: "1", month: "Julio", year: "2027", amount: 1500000, dueDate: "2027-07-15", status: "pending" }],
  "6269303": [{ id: "1", month: "Agosto", year: "2027", amount: 1500000, dueDate: "2027-08-15", status: "pending" }],
  "2018896": [{ id: "1", month: "Septiembre", year: "2027", amount: 1500000, dueDate: "2027-09-15", status: "pending" }],
  "3230436": [{ id: "1", month: "Octubre", year: "2027", amount: 1500000, dueDate: "2027-10-15", status: "pending" }],
  "6348583": [{ id: "1", month: "Noviembre", year: "2027", amount: 1500000, dueDate: "2027-11-15", status: "pending" }],
  "8092721": [{ id: "1", month: "Diciembre", year: "2027", amount: 1500000, dueDate: "2027-12-15", status: "pending" }],
  "81860063": [{ id: "1", month: "Enero", year: "2028", amount: 1500000, dueDate: "2028-01-15", status: "pending" }],
  "4391623": [{ id: "1", month: "Febrero", year: "2028", amount: 1500000, dueDate: "2028-02-15", status: "pending" }],
  "5620639": [{ id: "1", month: "Marzo", year: "2028", amount: 1500000, dueDate: "2028-03-15", status: "pending" }],
  "5133908": [{ id: "1", month: "Abril", year: "2028", amount: 1500000, dueDate: "2028-04-15", status: "pending" }],
  "3368066": [{ id: "1", month: "Mayo", year: "2028", amount: 1500000, dueDate: "2028-05-15", status: "pending" }],
  "2331330": [{ id: "1", month: "Junio", year: "2028", amount: 1500000, dueDate: "2028-06-15", status: "pending" }],
  "5686169": [{ id: "1", month: "Julio", year: "2028", amount: 1500000, dueDate: "2028-07-15", status: "pending" }],
  "6241824": [{ id: "1", month: "Agosto", year: "2028", amount: 1500000, dueDate: "2028-08-15", status: "pending" }]
};

const StudentPortal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'grades' | 'payments'>('grades');
  const { user, logout } = useAuth(); // 👈 Usa logout y user del contexto

  // 📌 Tomar matrícula del usuario logueado
  const enrollmentNumber = user?.username ?? "5701508";

  // 📌 Obtener datos según matrícula
  const grades: Grade[] = mockGrades[enrollmentNumber] || [];
  const payments: Payment[] = mockPayments[enrollmentNumber] || [];

  const getGradeColor = (grade: number) => {
    if (grade >= 5) return 'text-green-600 bg-green-100';
    if (grade >= 3) return 'text-blue-600 bg-blue-100';
    if (grade >= 2) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPaymentStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'overdue': return <AlertCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-PY', {
      style: 'currency',
      currency: 'PYG',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const calculateAverage = () => {
    if (grades.length === 0) return "0.0";
    const total = grades.reduce((sum, grade) => sum + grade.grade, 0);
    return (total / grades.length).toFixed(1);
  };

  const approvedSubjects = grades.filter(g => g.status === 'approved').length;
  const failedSubjects = grades.filter(g => g.status === 'failed').length;
  const totalPaid = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0);
  const totalPending = payments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">
            Portal del Estudiante - Matrícula: {enrollmentNumber}
          </h1>
          <button
            onClick={() => {
              logout();
              window.location.reload();
            }}
            className="flex items-center px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Cerrar Sesión
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="border-b border-gray-200 flex">
            <button
              onClick={() => setActiveTab('grades')}
              className={`flex-1 py-4 px-6 ${activeTab === 'grades' ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-500' : 'text-gray-500'}`}
            >
              <Award className="h-5 w-5 inline mr-2" />
              Calificaciones
            </button>
            <button
              onClick={() => setActiveTab('payments')}
              className={`flex-1 py-4 px-6 ${activeTab === 'payments' ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-500' : 'text-gray-500'}`}
            >
              <DollarSign className="h-5 w-5 inline mr-2" />
              Estado de Pagos
            </button>
          </div>

          {/* Grades */}
          {activeTab === 'grades' && (
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-4">Mis Calificaciones</h2>
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-2">Materia</th>
                    <th className="px-4 py-2">Nota</th>
                    <th className="px-4 py-2">Período</th>
                    <th className="px-4 py-2">Fecha</th>
                    <th className="px-4 py-2">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {grades.map((grade) => (
                    <tr key={grade.id} className="hover:bg-gray-50">
                      <td className="px-4 py-2">{grade.subject}</td>
                      <td className="px-4 py-2">
                        <span className={`px-2 py-1 rounded-full ${getGradeColor(grade.grade)}`}>
                          {grade.grade}
                        </span>
                      </td>
                      <td className="px-4 py-2">{grade.term}</td>
                      <td className="px-4 py-2">{new Date(grade.date).toLocaleDateString('es-PY')}</td>
                      <td className="px-4 py-2">
                        <span className={`px-2 py-1 rounded-full ${getStatusColor(grade.status)}`}>
                          {grade.status === 'approved' ? 'Aprobado' : grade.status === 'failed' ? 'Reprobado' : 'Pendiente'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Payments */}
          {activeTab === 'payments' && (
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-4">Estado de Pagos</h2>
              {payments.map((p) => (
                <div key={p.id} className="border p-4 mb-3 rounded-lg">
                  <h3 className="font-medium">Cuota {p.month} {p.year}</h3>
                  <p>Monto: {formatCurrency(p.amount)}</p>
                  <p>Vence: {new Date(p.dueDate).toLocaleDateString('es-PY')}</p>
                  <p>
                    Estado:{' '}
                    <span className={`px-2 py-1 rounded-full ${getPaymentStatusColor(p.status)}`}>
                      {p.status}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentPortal;

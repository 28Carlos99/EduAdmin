import React, { useState, useEffect } from 'react';
import { DollarSign, AlertCircle, CheckCircle, Clock, Plus, Search, Filter, Download, Eye } from 'lucide-react';
import StudentPaymentForm from './StudentPaymentForm';
import { getPayments } from '../../services/payments.service';

const PaymentsDashboard: React.FC = () => {
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [payments, setPayments] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // 🔹 Cargar pagos desde backend
  useEffect(() => {
    getPayments()
      .then((res) => {
        console.log('Pagos cargados:', res);
        setPayments(res);
      })
      .catch((err) => console.error('Error cargando pagos', err));
  }, []);

  const paymentsData = {
    totalCollected: payments.reduce((sum, payment) => sum + (payment.amount || 0), 0),
    pendingPayments: 0,
    overduePayments: 0,
  };

  const handleSavePayment = (newPayment: any) => {
    setPayments(prev => [newPayment, ...prev]);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-PY', {
      style: 'currency',
      currency: 'PYG',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getMonthName = (month: string) => {
    const months: Record<string, string> = {
      '01': 'Enero', '02': 'Febrero', '03': 'Marzo', '04': 'Abril',
      '05': 'Mayo', '06': 'Junio', '07': 'Julio', '08': 'Agosto',
      '09': 'Septiembre', '10': 'Octubre', '11': 'Noviembre', '12': 'Diciembre'
    };
    return months[month] || month;
  };

  const getPaymentMethodLabel = (method: string) => {
    const methods: Record<string, string> = {
      efectivo: 'Efectivo',
      transferencia: 'Transferencia',
      cheque: 'Cheque',
      tarjeta: 'Tarjeta'
    };
    return methods[method] || method;
  };

  const filteredPayments = payments.filter(payment => {
    const matchesSearch =
      payment.student?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.enrollmentNumber?.includes(searchTerm) ||
      payment.course?.name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || payment.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Pagos de Cuotas Mensuales</h2>
          <p className="text-gray-600 mt-1">Gestión de pagos de cuotas estudiantiles</p>
        </div>
        <button
          onClick={() => setShowPaymentForm(true)}
          className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-lg"
        >
          <Plus className="h-5 w-5 mr-2" />
          Registrar Pago
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 mb-1">Total Cobrado</p>
          <p className="text-2xl font-bold text-green-600">{formatCurrency(paymentsData.totalCollected)}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 mb-1">Pagos Pendientes</p>
          <p className="text-2xl font-bold text-yellow-600">{formatCurrency(paymentsData.pendingPayments)}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 mb-1">Pagos Vencidos</p>
          <p className="text-2xl font-bold text-red-600">{formatCurrency(paymentsData.overduePayments)}</p>
        </div>
      </div>

      {/* Tabla */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-xl font-semibold text-gray-800">
            Registro de Pagos ({filteredPayments.length})
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Matrícula</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Estudiante</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Curso</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Período</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Monto</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Método</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Fecha</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">{p.enrollmentNumber}</td>
                  <td className="px-6 py-4">{p.student?.name}</td>
                  <td className="px-6 py-4">{p.course?.name || "-"}</td>
                  <td className="px-6 py-4">{getMonthName(p.month)} {p.year}</td>
                  <td className="px-6 py-4">{formatCurrency(p.amount)}</td>
                  <td className="px-6 py-4">{getPaymentMethodLabel(p.paymentMethod)}</td>
                  <td className="px-6 py-4">{new Date(p.paymentDate).toLocaleDateString("es-PY")}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-800">
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredPayments.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No se encontraron pagos
          </div>
        )}
      </div>

      {/* Modal */}
      <StudentPaymentForm
        isOpen={showPaymentForm}
        onClose={() => setShowPaymentForm(false)}
        onSave={handleSavePayment}
      />
    </div>
  );
};

export default PaymentsDashboard;

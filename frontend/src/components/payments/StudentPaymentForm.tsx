import React, { useState, useEffect } from "react";
import { User, Calendar, DollarSign, Save, X } from "lucide-react";
import { getEstudiantes } from "../../services/estudiantes.service";
import { Estudiante } from "../../types";

interface StudentPaymentFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (payment: any) => void;
}

const StudentPaymentForm: React.FC<StudentPaymentFormProps> = ({
  isOpen,
  onClose,
  onSave,
}) => {
  const [formData, setFormData] = useState({
    enrollmentNumber: "",
    studentName: "",
    month: "",
    year: new Date().getFullYear().toString(),
    amount: "",
    paymentDate: new Date().toISOString().split("T")[0],
    paymentMethod: "efectivo",
    reference: "",
    notes: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [students, setStudents] = useState<Estudiante[]>([]);

  const months = [
    { value: "01", label: "Enero" },
    { value: "02", label: "Febrero" },
    { value: "03", label: "Marzo" },
    { value: "04", label: "Abril" },
    { value: "05", label: "Mayo" },
    { value: "06", label: "Junio" },
    { value: "07", label: "Julio" },
    { value: "08", label: "Agosto" },
    { value: "09", label: "Septiembre" },
    { value: "10", label: "Octubre" },
    { value: "11", label: "Noviembre" },
    { value: "12", label: "Diciembre" },
  ];

  const paymentMethods = [
    { value: "efectivo", label: "Efectivo" },
    { value: "transferencia", label: "Transferencia Bancaria" },
    { value: "cheque", label: "Cheque" },
    { value: "tarjeta", label: "Tarjeta de Crédito/Débito" },
  ];

  // Cargar estudiantes desde el backend
  useEffect(() => {
    getEstudiantes()
      .then((res) => setStudents(res))
      .catch((err) => console.error("Error cargando estudiantes", err));
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    if (name === "enrollmentNumber") {
      const selectedStudent = students.find(
        (s) => s.enrollmentNumber === value
      );
      setFormData((prev) => ({
        ...prev,
        enrollmentNumber: value,
        studentName: selectedStudent ? selectedStudent.name : "",
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const formatAmount = (value: string) => {
    const numericValue = value.replace(/[^\d.,]/g, "");
    return numericValue.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    const formattedValue = formatAmount(value);
    setFormData((prev) => ({ ...prev, amount: formattedValue }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.enrollmentNumber) {
      newErrors.enrollmentNumber = "La matrícula es requerida";
    }
    if (!formData.amount.trim()) {
      newErrors.amount = "El monto es requerido";
    } else {
      const numericAmount = parseFloat(
        formData.amount.replace(/\./g, "").replace(",", ".")
      );
      if (isNaN(numericAmount) || numericAmount <= 0) {
        newErrors.amount = "El monto debe ser un número válido mayor a 0";
      }
    }
    if (!formData.month) {
      newErrors.month = "El mes es requerido";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      const paymentData = {
        enrollmentNumber: formData.enrollmentNumber,
        month: formData.month,
        year: formData.year,
        amount: parseFloat(
          formData.amount.replace(/\./g, "").replace(",", ".")
        ),
        paymentDate: formData.paymentDate,
        paymentMethod: formData.paymentMethod,
        reference: formData.reference,
        notes: formData.notes,
      };

      try {
        const res = await fetch("http://localhost:3000/payments", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(paymentData),
        });

        if (!res.ok) {
          throw new Error(`Error en el servidor: ${res.statusText}`);
        }

        const savedPayment = await res.json();

        // ✅ Actualizamos el dashboard
        onSave(savedPayment);

        // Reset formulario
        setFormData({
          enrollmentNumber: "",
          studentName: "",
          month: "",
          year: new Date().getFullYear().toString(),
          amount: "",
          paymentDate: new Date().toISOString().split("T")[0],
          paymentMethod: "efectivo",
          reference: "",
          notes: "",
        });

        onClose();
      } catch (error) {
        console.error("Error guardando el pago:", error);
        alert("No se pudo registrar el pago. Intenta de nuevo.");
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">
            Registrar Pago de Cuota
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-6 w-6 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Matrícula + Nombre estudiante */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User className="h-4 w-4 inline mr-2" />
                Matrícula
              </label>
              <select
                name="enrollmentNumber"
                value={formData.enrollmentNumber}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border rounded-lg ${
                  errors.enrollmentNumber
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              >
                <option value="">Seleccionar matrícula</option>
                {students.map((s) => (
                  <option key={s.id} value={s.enrollmentNumber}>
                    {s.enrollmentNumber}
                  </option>
                ))}
              </select>
              {errors.enrollmentNumber && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.enrollmentNumber}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre del Estudiante
              </label>
              <input
                type="text"
                name="studentName"
                value={formData.studentName}
                disabled
                className="w-full px-4 py-3 border rounded-lg bg-gray-100"
              />
            </div>
          </div>

          {/* Mes, Año, Monto */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="h-4 w-4 inline mr-2" />
                Mes
              </label>
              <select
                name="month"
                value={formData.month}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border rounded-lg ${
                  errors.month ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Seleccionar mes</option>
                {months.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
              {errors.month && (
                <p className="text-red-500 text-sm mt-1">{errors.month}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Año
              </label>
              <input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border rounded-lg border-gray-300"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <DollarSign className="h-4 w-4 inline mr-2" />
                Monto (Gs.)
              </label>
              <input
                type="text"
                name="amount"
                value={formData.amount}
                onChange={handleAmountChange}
                placeholder="1.500.000"
                className={`w-full px-4 py-3 border rounded-lg ${
                  errors.amount ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.amount && (
                <p className="text-red-500 text-sm mt-1">{errors.amount}</p>
              )}
            </div>
          </div>

          {/* Método de pago */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Método de Pago
            </label>
            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border rounded-lg border-gray-300"
            >
              {paymentMethods.map((method) => (
                <option key={method.value} value={method.value}>
                  {method.label}
                </option>
              ))}
            </select>
          </div>

          {/* Referencia */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Referencia/Comprobante
            </label>
            <input
              type="text"
              name="reference"
              value={formData.reference}
              onChange={handleInputChange}
              placeholder="Número de comprobante"
              className="w-full px-4 py-3 border rounded-lg border-gray-300"
            />
          </div>

          {/* Observaciones */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Observaciones
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              rows={3}
              placeholder="Observaciones adicionales..."
              className="w-full px-4 py-3 border rounded-lg border-gray-300"
            />
          </div>

          {/* Botones */}
          <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 rounded-lg"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg flex items-center"
            >
              <Save className="h-5 w-5 mr-2" />
              Registrar Pago
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentPaymentForm;

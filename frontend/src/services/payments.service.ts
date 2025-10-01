// frontend/src/services/payments.service.ts

const API_URL = "http://localhost:3000"; // Ajusta si tu backend corre en otro puerto

export interface Payment {
  id?: string;
  enrollmentNumber: string;
  student?: { id: string; name: string };
  course?: { id: string; name: string };
  month: string; // "01".."12"
  year: number;
  amount: number;
  paymentMethod: "efectivo" | "transferencia" | "cheque" | "tarjeta";
  paymentDate: Date;
  status: "pagado" | "pendiente" | "vencido";
  createdAt?: Date;
  updatedAt?: Date;
}

// 👉 Helper para manejar la respuesta del backend
async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(
      `Error ${res.status}: ${errorText || res.statusText}`
    );
  }
  return res.json();
}

// Crear pago
export const createPayment = async (payment: Payment): Promise<Payment> => {
  const res = await fetch(`${API_URL}/payments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payment),
  });
  return handleResponse<Payment>(res);
};

// Obtener todos los pagos
export const getPayments = async (): Promise<Payment[]> => {
  const res = await fetch(`${API_URL}/payments`);
  return handleResponse<Payment[]>(res);
};

// Obtener un pago por ID
export const getPaymentById = async (id: string): Promise<Payment> => {
  const res = await fetch(`${API_URL}/payments/${id}`);
  return handleResponse<Payment>(res);
};

// Actualizar pago
export const updatePayment = async (
  id: string,
  payment: Partial<Payment>
): Promise<Payment> => {
  const res = await fetch(`${API_URL}/payments/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payment),
  });
  return handleResponse<Payment>(res);
};

// Eliminar pago
export const deletePayment = async (id: string): Promise<void> => {
  const res = await fetch(`${API_URL}/payments/${id}`, {
    method: "DELETE",
  });
  await handleResponse<void>(res);
};

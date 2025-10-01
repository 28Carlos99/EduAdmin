import React, { useState } from 'react';
import { BarChart3, PieChart, TrendingUp, Download, Loader2 } from 'lucide-react';

const MonthlyReportsDashboard: React.FC = () => {
  const [generatingReport, setGeneratingReport] = useState(false);
  const [downloadingReport, setDownloadingReport] = useState<number | null>(null);

  // Mock data
  const reportsData = {
    currentMonth: 'Marzo 2024',
    summary: {
      income: 125000,
      expenses: 85000,
      students: 1250,
      paymentCollection: 95,
    },
    recentReports: [
      {
        id: 1,
        name: 'Reporte Financiero - Febrero 2024',
        type: 'financial',
        date: '2024-02-28',
      },
      {
        id: 2,
        name: 'Reporte Académico - Febrero 2024',
        type: 'academic',
        date: '2024-02-28',
      },
      {
        id: 3,
        name: 'Reporte de Asistencia - Febrero 2024',
        type: 'attendance',
        date: '2024-02-28',
      },
    ],
  };

  const handleGenerateReport = () => {
    setGeneratingReport(true);
    // Simulate report generation
    setTimeout(() => {
      setGeneratingReport(false);
      // Add new report to the list
      reportsData.recentReports.unshift({
        id: Date.now(),
        name: `Reporte Financiero - ${reportsData.currentMonth}`,
        type: 'financial',
        date: new Date().toISOString().split('T')[0],
      });
    }, 2000);
  };

  const handleDownloadReport = (reportId: number) => {
    setDownloadingReport(reportId);
    // Simulate download
    setTimeout(() => {
      setDownloadingReport(null);
    }, 1500);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Informes Mensuales</h2>
        <button
          onClick={handleGenerateReport}
          disabled={generatingReport}
          className={`flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {generatingReport ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Download className="h-4 w-4 mr-2" />
          )}
          {generatingReport ? 'Generando...' : 'Generar Informe'}
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Ingresos del Mes</p>
              <p className="text-2xl font-bold text-green-600">
                ${reportsData.summary.income.toLocaleString()}
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Gastos del Mes</p>
              <p className="text-2xl font-bold text-red-600">
                ${reportsData.summary.expenses.toLocaleString()}
              </p>
            </div>
            <PieChart className="h-8 w-8 text-red-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Estudiantes</p>
              <p className="text-2xl font-bold text-blue-600">
                {reportsData.summary.students}
              </p>
            </div>
            <BarChart3 className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Cobro de Cuotas</p>
              <p className="text-2xl font-bold text-purple-600">
                {reportsData.summary.paymentCollection}%
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-purple-500" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Informes Recientes
          </h3>
          <div className="space-y-4">
            {reportsData.recentReports.map((report) => (
              <div
                key={report.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-800">{report.name}</p>
                  <p className="text-sm text-gray-500">{report.date}</p>
                </div>
                <button
                  onClick={() => handleDownloadReport(report.id)}
                  disabled={downloadingReport === report.id}
                  className="flex items-center px-3 py-1 text-sm text-blue-600 hover:text-blue-700 disabled:opacity-50"
                >
                  {downloadingReport === report.id ? (
                    <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                  ) : (
                    <Download className="h-4 w-4 mr-1" />
                  )}
                  {downloadingReport === report.id ? 'Descargando...' : 'Descargar'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonthlyReportsDashboard;
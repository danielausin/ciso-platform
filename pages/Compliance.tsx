
import React from 'react';
import DashboardCard from '../components/DashboardCard';
import SimpleRadarChart from '../components/charts/SimpleRadarChart';
import { COMPLIANCE_MATURITY_DATA } from '../constants';

const COMPLIANCE_DETAILS = [
    { service: 'Gestión de Vulnerabilidades', control: 'ISO A.12.6.1', nonCompliance: 'Media', investment: 5000 },
    { service: 'Monitorización y Respuesta', control: 'NIST DE.CM-8', nonCompliance: 'Baja', investment: 2500 },
    { service: 'Gestión de Identidades', control: 'ISO A.9.4.2', nonCompliance: 'Alta', investment: 15000 },
    { service: 'Protección de Datos', control: 'NIST PR.DS-1', nonCompliance: 'Baja', investment: 3000 },
];

const Compliance: React.FC = () => {
    
    const getNonComplianceColor = (level: string) => {
        switch(level) {
            case 'Alta': return 'bg-red-500';
            case 'Media': return 'bg-yellow-500';
            case 'Baja': return 'bg-green-500';
            default: return 'bg-gray-500';
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DashboardCard title="Gráfico de Madurez: ISO 27001">
                <SimpleRadarChart data={COMPLIANCE_MATURITY_DATA['ISO 27001']} />
            </DashboardCard>
            <DashboardCard title="Gráfico de Madurez: NIST CSF 2.0">
                <SimpleRadarChart data={COMPLIANCE_MATURITY_DATA['NIST CSF 2.0']} />
            </DashboardCard>
            
            <DashboardCard title="Requisitos Normativos y Nivel de Incumplimiento" className="lg:col-span-2">
                 <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-400">
                        <thead className="text-xs text-gray-300 uppercase bg-gray-700">
                            <tr>
                                <th scope="col" className="px-6 py-3">Servicio de Seguridad</th>
                                <th scope="col" className="px-6 py-3">Control/Requisito</th>
                                <th scope="col" className="px-6 py-3">Nivel de Incumplimiento</th>
                                <th scope="col" className="px-6 py-3">Inversión para Subsanar</th>
                            </tr>
                        </thead>
                        <tbody>
                            {COMPLIANCE_DETAILS.map((item) => (
                                <tr key={item.control} className="bg-gray-800 border-b border-gray-700 hover:bg-gray-600">
                                    <td className="px-6 py-4 font-medium text-white whitespace-nowrap">{item.service}</td>
                                    <td className="px-6 py-4">{item.control}</td>
                                    <td className="px-6 py-4">
                                         <span className={`px-3 py-1 text-xs font-semibold rounded-full text-white ${getNonComplianceColor(item.nonCompliance)}`}>
                                            {item.nonCompliance}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 font-semibold text-teal-300">${item.investment.toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </DashboardCard>
        </div>
    );
};

export default Compliance;

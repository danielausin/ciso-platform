
import React from 'react';
import DashboardCard from '../components/DashboardCard';

const ASSETS_DATA = [
    { name: 'CRM-CC-01', businessLine: 'Call Center', risk: 65, status: 'Medio' },
    { name: 'DB-ECOMM-PROD', businessLine: 'Ecommerce', risk: 85, status: 'Alto' },
    { name: 'PAY-GW-ECOMM', businessLine: 'Ecommerce', risk: 92, status: 'Crítico' },
    { name: 'PBX-VOIP-01', businessLine: 'Call Center', risk: 75, status: 'Alto' },
];

const PROCEDURE_DATA = {
    elaborados: 45,
    pendientes: 12,
    enRevision: 8,
    costePendiente: 15000,
};

const ISMSMaintenance: React.FC = () => {
    
    const getRiskColor = (risk: number) => {
        if (risk >= 90) return 'text-red-400';
        if (risk >= 80) return 'text-orange-400';
        if (risk >= 60) return 'text-yellow-400';
        return 'text-green-400';
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DashboardCard title="Estado de la Documentación (Procedimientos)">
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-700 p-4 rounded-lg text-center">
                        <p className="text-3xl font-bold text-green-400">{PROCEDURE_DATA.elaborados}</p>
                        <p className="text-gray-300">Elaborados/Completados</p>
                    </div>
                    <div className="bg-gray-700 p-4 rounded-lg text-center">
                        <p className="text-3xl font-bold text-yellow-400">{PROCEDURE_DATA.enRevision}</p>
                        <p className="text-gray-300">En Revisión</p>
                    </div>
                    <div className="bg-gray-700 p-4 rounded-lg text-center col-span-2">
                        <p className="text-3xl font-bold text-red-400">{PROCEDURE_DATA.pendientes}</p>
                        <p className="text-gray-300">Pendientes de Elaborar</p>
                        <p className="text-sm text-gray-400 mt-1">Coste estimado: ${PROCEDURE_DATA.costePendiente.toLocaleString()}</p>
                    </div>
                </div>
            </DashboardCard>

            <DashboardCard title="Inventario de Activos Críticos y Riesgo Residual">
                 <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-400">
                        <thead className="text-xs text-gray-300 uppercase bg-gray-700">
                            <tr>
                                <th scope="col" className="px-6 py-3">Activo</th>
                                <th scope="col" className="px-6 py-3">Línea de Negocio</th>
                                <th scope="col" className="px-6 py-3">Riesgo Residual</th>
                            </tr>
                        </thead>
                        <tbody>
                            {ASSETS_DATA.map((asset) => (
                                <tr key={asset.name} className="bg-gray-800 border-b border-gray-700 hover:bg-gray-600">
                                    <td className="px-6 py-4 font-medium text-white whitespace-nowrap">{asset.name}</td>
                                    <td className="px-6 py-4">{asset.businessLine}</td>
                                    <td className={`px-6 py-4 font-bold ${getRiskColor(asset.risk)}`}>
                                        {asset.risk}% ({asset.status})
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </DashboardCard>
        </div>
    );
};

export default ISMSMaintenance;


import React from 'react';
import DashboardCard from '../components/DashboardCard';

const VENDORS = {
    evaluacion: ['Proveedor A (Cloud)', 'Proveedor B (Soporte TI)'],
    completados: ['Proveedor C (Software)', 'Proveedor D (Hardware)'],
    aEvaluar: ['Proveedor E (Comunicaciones)', 'Proveedor F (Desarrollo)'],
};

const VendorList: React.FC<{ title: string; vendors: string[]; color: string }> = ({ title, vendors, color }) => (
    <div>
        <h4 className={`font-semibold text-lg mb-2 text-${color}-400`}>{title}</h4>
        <ul className="space-y-2">
            {vendors.map(vendor => (
                <li key={vendor} className="bg-gray-700 p-3 rounded-md flex items-center">
                    <span className={`h-2 w-2 rounded-full bg-${color}-400 mr-3`}></span>
                    {vendor}
                </li>
            ))}
        </ul>
    </div>
);

const VendorAssessment: React.FC = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <DashboardCard title="Análisis de Postura de Seguridad (Proveedor de TI)">
                 <p className="text-gray-300 mb-4">
                    Evaluación basada en ISO 27001 y política de seguridad interna.
                </p>
                <div className="bg-gray-700 p-4 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                        <span className="font-bold text-white">Madurez General</span>
                        <span className="font-semibold text-teal-300">82%</span>
                    </div>
                    <div className="w-full bg-gray-600 rounded-full h-4">
                        <div className="bg-teal-500 h-4 rounded-full" style={{ width: '82%' }}></div>
                    </div>
                </div>
            </DashboardCard>
            
            <DashboardCard title="Estado de Evaluaciones" className="lg:col-span-2">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <VendorList title="En Evaluación" vendors={VENDORS.evaluacion} color="yellow" />
                    <VendorList title="Completados" vendors={VENDORS.completados} color="green" />
                    <VendorList title="A Evaluar" vendors={VENDORS.aEvaluar} color="blue" />
                </div>
            </DashboardCard>
        </div>
    );
};

export default VendorAssessment;

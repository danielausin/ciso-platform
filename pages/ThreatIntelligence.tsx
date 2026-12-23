
import React from 'react';
import DashboardCard from '../components/DashboardCard';

const TTP_DATA = [
    { code: 'T1566', name: 'Phishing', maturity: 85 },
    { code: 'T1059', name: 'Command and Scripting Interpreter', maturity: 92 },
    { code: 'T1078', name: 'Valid Accounts', maturity: 78 },
    { code: 'T1486', name: 'Data Encrypted for Impact', maturity: 95 },
    { code: 'T1110', name: 'Brute Force', maturity: 88 },
];

const USE_CASE_DATA = {
    disponibles: 250,
    activados: 180,
    noActivados: 70,
};


const ThreatIntelligence: React.FC = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <DashboardCard title="Perfil de Amenaza" className="lg:col-span-3">
                <div className="flex items-center space-x-6 bg-gray-700 p-4 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                        <p className="text-lg font-semibold text-white">Empresa Financiera en España</p>
                        <p className="text-gray-300">Activos en Google GCP y Azure. Exposición a actores de amenazas con motivación financiera y hacktivistas.</p>
                    </div>
                </div>
            </DashboardCard>

            <DashboardCard title="Métricas Adicionales">
                 <div className="space-y-4">
                    <div className="flex justify-between items-center bg-gray-700/50 p-3 rounded-md">
                        <span className="font-semibold">Actores de Amenaza Relevantes</span>
                        <span className="text-2xl font-bold text-sky-400">12</span>
                    </div>
                    <div className="flex justify-between items-center bg-gray-700/50 p-3 rounded-md">
                        <span className="font-semibold">Familias de Malware Activas</span>
                        <span className="text-2xl font-bold text-sky-400">25</span>
                    </div>
                </div>
            </DashboardCard>

            <DashboardCard title="Casos de Uso del Repositorio">
                <div className="space-y-4">
                    <div className="flex justify-between items-center bg-green-900/50 p-3 rounded-md">
                        <span className="font-semibold text-green-300">Activados</span>
                        <span className="text-2xl font-bold text-green-300">{USE_CASE_DATA.activados}</span>
                    </div>
                    <div className="flex justify-between items-center bg-yellow-900/50 p-3 rounded-md">
                        <span className="font-semibold text-yellow-300">No Activados (Disponibles)</span>
                        <span className="text-2xl font-bold text-yellow-300">{USE_CASE_DATA.noActivados}</span>
                    </div>
                     <div className="flex justify-between items-center bg-gray-700/50 p-3 rounded-md mt-4 border-t border-gray-600 pt-4">
                        <span className="font-semibold">Total en Repositorio</span>
                        <span className="text-2xl font-bold text-white">{USE_CASE_DATA.disponibles}</span>
                    </div>
                </div>
            </DashboardCard>

            <DashboardCard title="Relación de TTPs y Nivel de Madurez" className="lg:col-span-3">
                 <div className="space-y-4">
                    {TTP_DATA.map(ttp => (
                        <div key={ttp.code} className="bg-gray-700/50 p-4 rounded-lg">
                            <div className="flex justify-between items-center mb-2">
                                <p className="font-bold text-white">{ttp.name} <span className="text-xs text-gray-400">({ttp.code})</span></p>
                                <p className="font-semibold text-sky-300">{ttp.maturity}%</p>
                            </div>
                            <div className="w-full bg-gray-600 rounded-full h-2.5">
                                <div className="bg-sky-500 h-2.5 rounded-full" style={{ width: `${ttp.maturity}%` }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </DashboardCard>
        </div>
    );
};

export default ThreatIntelligence;

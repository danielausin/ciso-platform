
import React from 'react';
import { UserRole } from '../types';
import DashboardCard from '../components/DashboardCard';
import { SOC_METRICS_DATA, INCIDENT_DATA, COMPLIANCE_MATURITY_DATA, TTP_COVERAGE_DATA } from '../constants';
import SimpleLineChart from '../components/charts/SimpleLineChart';
import SimpleRadarChart from '../components/charts/SimpleRadarChart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';


interface DashboardProps {
    userRole: UserRole;
}

const KPIValue: React.FC<{ value: string; label: string; change?: number; }> = ({ value, label, change }) => (
    <div className="text-center">
        <p className="text-4xl font-bold text-sky-400">{value}</p>
        <p className="text-gray-400">{label}</p>
        {change !== undefined && (
            <p className={`text-sm ${change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {change >= 0 ? `+${change}` : change}% vs. mes anterior
            </p>
        )}
    </div>
);


const StrategicDashboard: React.FC = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <DashboardCard title="% Riesgos Críticos Tratados">
                <KPIValue value="85%" label="Completado" change={5}/>
            </DashboardCard>
            <DashboardCard title="Alineación Negocio y Seguridad">
                <KPIValue value="92%" label="Alineado" change={2}/>
            </DashboardCard>
            <DashboardCard title="Ratio Inversión/Ingresos">
                <KPIValue value="4.5%" label="Ratio Actual" change={-0.2}/>
            </DashboardCard>
            <DashboardCard title="Cumplimiento Regulatorio">
                <KPIValue value="88%" label="General" change={3}/>
            </DashboardCard>

            <DashboardCard title="Madurez del SGSI (ISO 27001)" className="lg:col-span-2">
                <SimpleRadarChart data={COMPLIANCE_MATURITY_DATA['ISO 27001']} />
            </DashboardCard>

            <DashboardCard title="Incidentes de Alto Impacto" className="lg:col-span-2">
                 <SimpleLineChart data={INCIDENT_DATA} lines={[{ key: 'Alto Impacto', color: '#ef4444' }]} xAxisKey="name" />
            </DashboardCard>
        </div>
    );
};

const TechnicalDashboard: React.FC = () => {
    return (
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             <DashboardCard title="% Cumplimiento Normativo (Técnico)">
                <KPIValue value="95%" label="ISO 27001" />
            </DashboardCard>
            <DashboardCard title="Auditorías sin Hallazgos Críticos">
                <KPIValue value="2" label="Último trimestre"/>
            </DashboardCard>
            <DashboardCard title="Vulnerabilidades Críticas en SLA">
                <KPIValue value="98%" label="Corregidas"/>
            </DashboardCard>
             <DashboardCard title="Madurez SGSI (Técnica)">
                <KPIValue value="Nivel 4" label="Optimizado"/>
            </DashboardCard>

            <DashboardCard title="Métricas de Desempeño (SOC)" className="lg:col-span-2">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {SOC_METRICS_DATA.map(metric => (
                     <div key={metric.name} className="text-center p-2 bg-gray-700 rounded-md">
                        <p className="text-2xl font-bold text-teal-400">{metric.value}</p>
                        <p className="text-gray-400 text-sm">{metric.name} ({metric.unit})</p>
                    </div>
                ))}
                </div>
            </DashboardCard>

             <DashboardCard title="Cobertura de TTPs" className="lg:col-span-2">
                 <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={TTP_COVERAGE_DATA} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                        <XAxis type="number" stroke="#A0AEC0" />
                        <YAxis type="category" dataKey="name" width={120} stroke="#A0AEC0" />
                        <Tooltip contentStyle={{ backgroundColor: '#2D3748', border: '1px solid #4A5568' }} />
                        <Legend />
                        <Bar dataKey="value" name="TTPs" stackId="a" fill="#38bdf8" />
                        <Bar dataKey="rules" name="Reglas" stackId="a" fill="#34d399" />
                    </BarChart>
                </ResponsiveContainer>
             </DashboardCard>
        </div>
    );
};


const Dashboard: React.FC<DashboardProps> = ({ userRole }) => {
    return userRole === UserRole.STRATEGIC ? <StrategicDashboard /> : <TechnicalDashboard />;
};

export default Dashboard;

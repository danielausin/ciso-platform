
import React from 'react';
import DashboardCard from '../components/DashboardCard';
import { SOC_METRICS_DATA, INCIDENT_DATA, ALERTS_BY_SOURCE_DATA, DATA_INGESTION_DATA } from '../constants';
import SimpleLineChart from '../components/charts/SimpleLineChart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const SOCMonitoring: React.FC = () => {
    const totalCost = DATA_INGESTION_DATA.reduce((acc, item) => acc + item.cost, 0);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DashboardCard title="Métricas de Desempeño (SOC)" className="lg:col-span-2">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {SOC_METRICS_DATA.map(metric => (
                         <div key={metric.name} className="text-center p-4 bg-gray-700 rounded-lg">
                            <p className="text-3xl font-bold text-teal-400">{metric.value}</p>
                            <p className="text-gray-400">{metric.name} ({metric.unit})</p>
                        </div>
                    ))}
                </div>
            </DashboardCard>

            <DashboardCard title="Alertas por Fuente de Datos y Severidad">
                 <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={ALERTS_BY_SOURCE_DATA}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                        <XAxis dataKey="name" stroke="#A0AEC0" />
                        <YAxis stroke="#A0AEC0" />
                        <Tooltip contentStyle={{ backgroundColor: '#2D3748', border: '1px solid #4A5568' }} />
                        <Legend />
                        <Bar dataKey="Alta" stackId="a" fill="#ef4444" name="Alta" />
                        <Bar dataKey="Media" stackId="a" fill="#f59e0b" name="Media" />
                        <Bar dataKey="Baja" stackId="a" fill="#3b82f6" name="Baja" />
                    </BarChart>
                </ResponsiveContainer>
            </DashboardCard>

            <DashboardCard title="Línea de Tendencia de Incidentes de Alto Impacto">
                <SimpleLineChart data={INCIDENT_DATA} lines={[{ key: 'Alto Impacto', color: '#ef4444' }]} xAxisKey="name" />
            </DashboardCard>

            <DashboardCard title="Consumos SIEM: Volumen de Ingesta (GB)" >
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={DATA_INGESTION_DATA}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                        <XAxis dataKey="source" stroke="#A0AEC0" />
                        <YAxis stroke="#A0AEC0" />
                        <Tooltip contentStyle={{ backgroundColor: '#2D3748', border: '1px solid #4A5568' }} />
                        <Legend />
                        <Bar dataKey="volume" name="Volumen (GB)" fill="#8b5cf6" />
                    </BarChart>
                </ResponsiveContainer>
            </DashboardCard>

            <DashboardCard title="Consumos SIEM: Coste de Ingesta ($)">
                 <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={DATA_INGESTION_DATA}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                        <XAxis dataKey="source" stroke="#A0AEC0" />
                        <YAxis stroke="#A0AEC0" />
                        <Tooltip contentStyle={{ backgroundColor: '#2D3748', border: '1px solid #4A5568' }} />
                        <Legend />
                        <Bar dataKey="cost" name="Coste ($)" fill="#10b981" />
                    </BarChart>
                </ResponsiveContainer>
                <div className="text-center mt-4">
                    <p className="text-lg text-gray-400">Coste Total del Periodo</p>
                    <p className="text-3xl font-bold text-green-400">${totalCost.toLocaleString()}</p>
                </div>
            </DashboardCard>

        </div>
    );
};

export default SOCMonitoring;

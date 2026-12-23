
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface RadarChartProps {
    data: any[];
}

const SimpleRadarChart: React.FC<RadarChartProps> = ({ data }) => {
    return (
        <ResponsiveContainer width="100%" height={400}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                <PolarGrid stroke="#4A5568"/>
                <PolarAngleAxis dataKey="subject" stroke="#A0AEC0" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#4A5568" />
                <Radar name="Maturity" dataKey="A" stroke="#38bdf8" fill="#38bdf8" fillOpacity={0.6} />
                <Tooltip contentStyle={{ backgroundColor: '#2D3748', border: '1px solid #4A5568' }} />
                <Legend />
            </RadarChart>
        </ResponsiveContainer>
    );
};

export default SimpleRadarChart;

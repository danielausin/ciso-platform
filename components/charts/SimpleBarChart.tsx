
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface SimpleBarChartProps {
    data: any[];
    barKey: string;
    xAxisKey: string;
    fill: string;
}

const SimpleBarChart: React.FC<SimpleBarChartProps> = ({ data, barKey, xAxisKey, fill }) => {
    return (
        <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                <XAxis dataKey={xAxisKey} stroke="#A0AEC0" />
                <YAxis stroke="#A0AEC0" />
                <Tooltip contentStyle={{ backgroundColor: '#2D3748', border: '1px solid #4A5568' }} />
                <Legend />
                <Bar dataKey={barKey} fill={fill} />
            </BarChart>
        </ResponsiveContainer>
    );
};

export default SimpleBarChart;


import React from 'react';

interface DashboardCardProps {
    title: string;
    children: React.ReactNode;
    className?: string;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, children, className = '' }) => {
    return (
        <div className={`bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700 ${className}`}>
            <h3 className="text-lg font-semibold text-gray-300 mb-4">{title}</h3>
            <div>{children}</div>
        </div>
    );
};

export default DashboardCard;

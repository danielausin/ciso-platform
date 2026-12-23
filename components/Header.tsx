
import React from 'react';
import { UserRole } from '../types';

interface HeaderProps {
    pageTitle: string;
    userRole: UserRole;
    setUserRole: (role: UserRole) => void;
}

const Header: React.FC<HeaderProps> = ({ pageTitle, userRole, setUserRole }) => {
    return (
        <header className="h-20 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-6">
            <h1 className="text-2xl font-semibold text-white">{pageTitle}</h1>
            <div className="flex items-center">
                <span className="text-gray-400 mr-4">Vista de Perfil:</span>
                <div className="relative">
                    <select
                        value={userRole}
                        onChange={(e) => setUserRole(e.target.value as UserRole)}
                        className="bg-gray-700 text-white rounded-md py-2 px-4 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    >
                        <option value={UserRole.STRATEGIC}>{UserRole.STRATEGIC}</option>
                        <option value={UserRole.TECHNICAL}>{UserRole.TECHNICAL}</option>
                    </select>
                </div>
            </div>
        </header>
    );
};

export default Header;

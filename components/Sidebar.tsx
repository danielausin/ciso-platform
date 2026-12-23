
import React from 'react';
import { NavLink } from 'react-router-dom';
import { UserRole, NavItem } from '../types';
import { STRATEGIC_NAV_ITEMS, TECHNICAL_NAV_ITEMS } from '../constants';

interface SidebarProps {
    userRole: UserRole;
}

const Sidebar: React.FC<SidebarProps> = ({ userRole }) => {
    const navItems = userRole === UserRole.STRATEGIC ? STRATEGIC_NAV_ITEMS : TECHNICAL_NAV_ITEMS;

    return (
        <div className="w-64 bg-gray-800 text-gray-300 flex flex-col">
            <div className="h-20 flex items-center justify-center border-b border-gray-700">
                <ShieldCheckIcon />
                <h1 className="text-xl font-bold ml-2">CISO Platform</h1>
            </div>
            <nav className="flex-1 px-4 py-6">
                <ul>
                    {navItems.map((item) => (
                        <NavItemLink key={item.path} item={item} />
                    ))}
                </ul>
            </nav>
        </div>
    );
};

const NavItemLink: React.FC<{ item: NavItem }> = ({ item }) => (
    <li>
        <NavLink
            to={item.path}
            className={({ isActive }) =>
                `flex items-center px-4 py-3 my-1 rounded-md transition-colors duration-200 ${
                    isActive
                        ? 'bg-blue-600 text-white'
                        : 'hover:bg-gray-700 hover:text-white'
                }`
            }
        >
            {item.icon}
            <span className="ml-4">{item.label}</span>
        </NavLink>
    </li>
);

const ShieldCheckIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
);


export default Sidebar;

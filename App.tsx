
import React, { useState, useMemo } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { UserRole } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import VulnerabilityManagement from './pages/VulnerabilityManagement';
import SOCMonitoring from './pages/SOCMonitoring';
import ThreatIntelligence from './pages/ThreatIntelligence';
import ThreatHunting from './pages/ThreatHunting';
import ISMSMaintenance from './pages/ISMSMaintenance';
import VendorAssessment from './pages/VendorAssessment';
import Compliance from './pages/Compliance';
import BudgetAI from './pages/BudgetAI';
import { STRATEGIC_NAV_ITEMS, TECHNICAL_NAV_ITEMS } from './constants';

const AppContent: React.FC<{ userRole: UserRole; setUserRole: (role: UserRole) => void }> = ({ userRole, setUserRole }) => {
    const location = useLocation();

    const pageTitle = useMemo(() => {
        const navItems = userRole === UserRole.STRATEGIC ? STRATEGIC_NAV_ITEMS : TECHNICAL_NAV_ITEMS;
        const allNavItems = [...STRATEGIC_NAV_ITEMS, ...TECHNICAL_NAV_ITEMS]; // Search in both
        const currentNavItem = allNavItems.find(item => item.path === location.pathname);
        return currentNavItem ? currentNavItem.label : "Dashboard General";
    }, [location.pathname, userRole]);

    return (
        <div className="flex h-screen bg-gray-900 text-gray-100">
            <Sidebar userRole={userRole} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header pageTitle={pageTitle} userRole={userRole} setUserRole={setUserRole} />
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-900 p-6">
                    <Routes>
                        <Route path="/" element={<Dashboard userRole={userRole} />} />
                        <Route path="/vulnerabilities" element={<VulnerabilityManagement />} />
                        <Route path="/soc-monitoring" element={<SOCMonitoring />} />
                        <Route path="/threat-intelligence" element={<ThreatIntelligence />} />
                        <Route path="/threat-hunting" element={<ThreatHunting />} />
                        <Route path="/isms" element={<ISMSMaintenance />} />
                        <Route path="/vendors" element={<VendorAssessment />} />
                        <Route path="/compliance" element={<Compliance />} />
                        <Route path="/budget-ai" element={<BudgetAI />} />
                    </Routes>
                </main>
            </div>
        </div>
    );
};


const App: React.FC = () => {
    const [userRole, setUserRole] = useState<UserRole>(UserRole.STRATEGIC);

    return (
        <HashRouter>
            <AppContent userRole={userRole} setUserRole={setUserRole} />
        </HashRouter>
    );
};

export default App;

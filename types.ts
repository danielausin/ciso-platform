// FIX: Import React to use React.ReactNode type.
import React from 'react';

export enum UserRole {
    STRATEGIC = 'CISO Estratégico',
    TECHNICAL = 'CISO Técnico'
}

export interface NavItem {
    path: string;
    label: string;
    icon: React.ReactNode;
}

export interface Vulnerability {
    id: string;
    asset: string;
    cvss: number;
    status: 'Reportada' | 'Subsanada' | 'Asumida';
    activity: 'Test de Intrusión' | 'Bastionado';
}

export interface TechnicalAudit {
    id: string;
    name: string;
    status: 'En curso' | 'Pendiente de retest' | 'Completada';
    assets: string[];
    completionDate: string;
}
import React from 'react';
import { NavItem, UserRole, Vulnerability, TechnicalAudit } from './types';
import { ChartBarIcon, ShieldCheckIcon, BugAntIcon, MagnifyingGlassCircleIcon, CircleStackIcon, CpuChipIcon, UsersIcon, BuildingLibraryIcon, BeakerIcon } from './components/Icons';

// FIX: Replaced JSX syntax with React.createElement to prevent TypeScript errors in a .ts file.
// The file extension should ideally be .tsx, but this change works without renaming the file.
export const STRATEGIC_NAV_ITEMS: NavItem[] = [
    { path: '/', label: 'Dashboard Estratégico', icon: React.createElement(ChartBarIcon) },
    { path: '/compliance', label: 'Cumplimiento Normativo', icon: React.createElement(ShieldCheckIcon) },
    { path: '/isms', label: 'Mantenimiento SGSI', icon: React.createElement(BuildingLibraryIcon) },
    { path: '/vendors', label: 'Evaluación de Proveedores', icon: React.createElement(UsersIcon) },
    { path: '/budget-ai', label: 'IA de Presupuesto', icon: React.createElement(BeakerIcon) },
];

// FIX: Replaced JSX syntax with React.createElement to prevent TypeScript errors in a .ts file.
// The file extension should ideally be .tsx, but this change works without renaming the file.
export const TECHNICAL_NAV_ITEMS: NavItem[] = [
    { path: '/', label: 'Dashboard Técnico', icon: React.createElement(CpuChipIcon) },
    { path: '/vulnerabilities', label: 'Gestión de Vulnerabilidades', icon: React.createElement(BugAntIcon) },
    { path: '/soc-monitoring', label: 'Monitorización (SOC)', icon: React.createElement(CircleStackIcon) },
    { path: '/threat-intelligence', label: 'Inteligencia de Amenazas', icon: React.createElement(MagnifyingGlassCircleIcon) },
    { path: '/threat-hunting', label: 'Threat Hunting', icon: React.createElement(MagnifyingGlassCircleIcon) },
    { path: '/compliance', label: 'Cumplimiento Detallado', icon: React.createElement(ShieldCheckIcon) },
];

export const MOCK_VULNERABILITIES: Vulnerability[] = [
    { id: 'CVE-2023-4863', asset: 'UB-LOC-704', cvss: 9.8, status: 'Reportada', activity: 'Test de Intrusión' },
    { id: 'CVE-2023-5217', asset: 'WK-LOC-089', cvss: 7.5, status: 'Subsanada', activity: 'Bastionado' },
    { id: 'CVE-2023-38545', asset: 'SRV-DB-01', cvss: 8.1, status: 'Reportada', activity: 'Test de Intrusión' },
    { id: 'CVE-2023-29491', asset: 'FW-PERIM-01', cvss: 5.3, status: 'Asumida', activity: 'Bastionado' },
    { id: 'CVE-2024-1709', asset: 'APP-ECOMM-01', cvss: 10.0, status: 'Reportada', activity: 'Test de Intrusión' },
    { id: 'CVE-2024-21887', asset: 'VPN-GW-01', cvss: 9.1, status: 'Subsanada', activity: 'Bastionado' },
];

export const MOCK_TECHNICAL_AUDITS: TechnicalAudit[] = [
    { id: 'AUD-001', name: 'Auditoría Q1 Ecommerce', status: 'Completada', assets: ['APP-ECOMM-01', 'SRV-DB-01'], completionDate: '2024-03-15' },
    { id: 'AUD-002', name: 'Auditoría Q2 Call Center', status: 'En curso', assets: ['WK-CC-010', 'SRV-CRM-02'], completionDate: '2024-06-30' },
    { id: 'AUD-003', name: 'Retest Infra Core', status: 'Pendiente de retest', assets: ['FW-PERIM-01', 'VPN-GW-01'], completionDate: '2024-07-10' },
];

export const VULN_TREND_DATA = [
    { name: 'Ene', reportadas: 30, subsanadas: 20 },
    { name: 'Feb', reportadas: 25, subsanadas: 18 },
    { name: 'Mar', reportadas: 40, subsanadas: 35 },
    { name: 'Abr', reportadas: 32, subsanadas: 28 },
    { name: 'May', reportadas: 38, subsanadas: 30 },
    { name: 'Jun', reportadas: 22, subsanadas: 15 },
];

export const AUDIT_TREND_DATA = [
    { name: 'Mes Anterior', value: 2 },
    { name: 'Mes Actual', value: 3 },
];

export const SOC_METRICS_DATA = [
    { name: 'MTTA', value: 10, unit: 'min' },
    { name: 'MTTIR', value: 25, unit: 'min' },
    { name: 'MTTN', value: 45, unit: 'min' },
    { name: 'MTTR', value: 120, unit: 'min' },
];

export const INCIDENT_DATA = [
    { name: 'Ene', 'Alto Impacto': 2 },
    { name: 'Feb', 'Alto Impacto': 1 },
    { name: 'Mar', 'Alto Impacto': 3 },
    { name: 'Abr', 'Alto Impacto': 2 },
    { name: 'May', 'Alto Impacto': 4 },
    { name: 'Jun', 'Alto Impacto': 1 },
];

export const ALERTS_BY_SOURCE_DATA = [
  { name: 'Crowdstrike', 'Baja': 120, 'Media': 60, 'Alta': 15 },
  { name: 'CloudFlare', 'Baja': 300, 'Media': 150, 'Alta': 40 },
  { name: 'AWS', 'Baja': 80, 'Media': 45, 'Alta': 10 },
  { name: 'Office 365', 'Baja': 250, 'Media': 90, 'Alta': 25 },
];

export const DATA_INGESTION_DATA = [
    { source: 'Crowdstrike', volume: 500, cost: 1250 },
    { source: 'CloudFlare', volume: 1200, cost: 3000 },
    { source: 'AWS', volume: 800, cost: 2000 },
    { source: 'Office 365', volume: 950, cost: 2375 },
];

export const TTP_COVERAGE_DATA = [
    { name: 'TTPs Cubiertas', value: 150, rules: 450, useCases: 120, playbooks: 110 },
    { name: 'TTPs No Cubiertas', value: 80, rules: 200, playbooks: 50 },
];

export const COMPLIANCE_MATURITY_DATA = {
    'ISO 27001': [
        { subject: 'Política', A: 85, fullMark: 100 },
        { subject: 'Organización', A: 90, fullMark: 100 },
        { subject: 'RRHH', A: 75, fullMark: 100 },
        { subject: 'Activos', A: 80, fullMark: 100 },
        { subject: 'Acceso', A: 95, fullMark: 100 },
        { subject: 'Criptografía', A: 70, fullMark: 100 },
    ],
    'NIST CSF 2.0': [
        { subject: 'Identify', A: 88, fullMark: 100 },
        { subject: 'Protect', A: 92, fullMark: 100 },
        { subject: 'Detect', A: 80, fullMark: 100 },
        { subject: 'Respond', A: 78, fullMark: 100 },
        { subject: 'Recover', A: 85, fullMark: 100 },
        { subject: 'Govern', A: 90, fullMark: 100 },
    ],
};

export const SERVICE_COSTS = {
    "Gestión de vulnerabilidades": 80000,
    "Monitorización y respuesta (SOC)": 90000,
    "Inteligencia de amenazas": 65000,
    "Búsqueda activa de amenazas": 75000,
    "Mantenimiento de SGSI": 90000,
    "Licencias de tecnologías de seguridad": 25000,
    "Redes y comunicaciones": 90000,
    "Gestión de identidades": 130000,
    "Google Cloud": 7000 * 12,
    "AWS": 5000 * 12,
    "Azure": 2000 * 12,
    "CASB": 1000 * 12,
    "DLP": 2000 * 12,
    "CMDB": 3000 * 12,
    "Protección avanzada": 23000 * 12
};
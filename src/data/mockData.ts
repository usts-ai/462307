export interface IntegrationStatus {
  id: number;
  name: string;
  type: 'api' | 'csv' | 'sql';
  status: 'active' | 'inactive' | 'error' | 'pending';
  lastSync: string;
  successRate: number;
}

export interface DataFlowMetric {
  date: string;
  sent: number;
  received: number;
}

export interface SystemMetric {
  timestamp: string;
  cpu: number;
  memory: number;
  errorRate: number;
}

export interface RecentActivity {
  id: number;
  action: string;
  source: string;
  destination: string;
  status: 'success' | 'error' | 'pending';
  timestamp: string;
  message: string;
}

export const integrationStatuses: IntegrationStatus[] = [
  {
    id: 1,
    name: 'CRM Entreprise',
    type: 'api',
    status: 'active',
    lastSync: '2025-08-12 14:30:22',
    successRate: 98.5
  },
  {
    id: 2,
    name: 'Plateforme Comptable',
    type: 'csv',
    status: 'active',
    lastSync: '2025-08-12 13:45:17',
    successRate: 100
  },
  {
    id: 3,
    name: 'Gestion de Stock',
    type: 'sql',
    status: 'error',
    lastSync: '2025-08-12 08:12:45',
    successRate: 72.3
  },
  {
    id: 4,
    name: 'Suivi Clients',
    type: 'api',
    status: 'active',
    lastSync: '2025-08-12 14:55:01',
    successRate: 97.8
  },
  {
    id: 5,
    name: 'Plateforme RH',
    type: 'sql',
    status: 'inactive',
    lastSync: '2025-08-11 17:22:38',
    successRate: 0
  },
  {
    id: 6,
    name: 'Système Facturation',
    type: 'api',
    status: 'pending',
    lastSync: '2025-08-12 15:02:11',
    successRate: 0
  }
];

export const dataFlowMetrics: DataFlowMetric[] = [
  { date: '08/06', sent: 1430, received: 1320 },
  { date: '08/07', sent: 1520, received: 1440 },
  { date: '08/08', sent: 1380, received: 1350 },
  { date: '08/09', sent: 1590, received: 1520 },
  { date: '08/10', sent: 1480, received: 1390 },
  { date: '08/11', sent: 1620, received: 1550 },
  { date: '08/12', sent: 1710, received: 1670 }
];

export const systemMetrics: SystemMetric[] = [
  { timestamp: '09:00', cpu: 42, memory: 38, errorRate: 0.5 },
  { timestamp: '10:00', cpu: 48, memory: 42, errorRate: 0.7 },
  { timestamp: '11:00', cpu: 55, memory: 45, errorRate: 1.2 },
  { timestamp: '12:00', cpu: 62, memory: 51, errorRate: 1.0 },
  { timestamp: '13:00', cpu: 58, memory: 49, errorRate: 0.8 },
  { timestamp: '14:00', cpu: 65, memory: 55, errorRate: 1.5 },
  { timestamp: '15:00', cpu: 72, memory: 60, errorRate: 1.8 }
];

export const recentActivities: RecentActivity[] = [
  {
    id: 1,
    action: 'Synchronisation',
    source: 'CRM Entreprise',
    destination: 'Plateforme Comptable',
    status: 'success',
    timestamp: '15:28:42',
    message: 'Synchronisation complète réussie - 256 enregistrements traités'
  },
  {
    id: 2,
    action: 'Export CSV',
    source: 'Plateforme Comptable',
    destination: 'Local',
    status: 'success',
    timestamp: '15:15:08',
    message: 'Export réussi - rapport_mensuel_aout.csv'
  },
  {
    id: 3,
    action: 'Importation',
    source: 'CSV',
    destination: 'Gestion de Stock',
    status: 'error',
    timestamp: '14:52:16',
    message: 'Erreur de validation - Format incompatible'
  },
  {
    id: 4,
    action: 'Mise à jour API',
    source: 'Suivi Clients',
    destination: 'CRM Entreprise',
    status: 'pending',
    timestamp: '14:48:33',
    message: 'Mise à jour en cours - 45% complété'
  },
  {
    id: 5,
    action: 'Connexion SQL',
    source: 'Base principale',
    destination: 'Système Facturation',
    status: 'success',
    timestamp: '14:30:21',
    message: 'Connexion établie avec succès'
  }
];

export const integrationTypes = [
  { 
    name: 'API REST', 
    description: 'Connexion directe via API REST pour synchronisation en temps réel', 
    count: 12,
    icon: 'M4 6h16M4 12h16m-7 6h7'
  },
  { 
    name: 'Import/Export CSV', 
    description: 'Transfert de données structurées via fichiers CSV', 
    count: 8,
    icon: 'M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 0a2 2 0 012-2h2a2 2 0 012 2m0 0a2 2 0 012-2h2a2 2 0 012 2v10a2 2 0 01-2 2h-2a2 2 0 01-2-2m0 0V7'
  },
  { 
    name: 'Connexion SQL', 
    description: 'Accès direct aux bases de données via requêtes SQL', 
    count: 5,
    icon: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4'
  },
  { 
    name: 'Webhooks', 
    description: 'Déclencheurs événementiels pour actions automatisées', 
    count: 3,
    icon: 'M13 10V3L4 14h7v7l9-11h-7z'
  }
];

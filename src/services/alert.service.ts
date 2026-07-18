import { HealthAlert } from '../types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.medlens.healthcare';
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const MOCK_ALERTS: HealthAlert[] = [
  {
    id: 'alt_001',
    title: 'Substandard Batch Recall: Paracetamol Tablets IP 500mg',
    medicineName: 'Paracetamol IP 500mg',
    batchNumber: 'PCL-99120',
    manufacturer: 'Alkem Laboratories Ltd.',
    severity: 'high',
    details: 'CDSCO detected insufficient active pharmaceutical ingredient dissolution rate. Entire batch PCL-99120 has been recalled.',
    publishDate: '2026-07-15T12:00:00Z'
  },
  {
    id: 'alt_002',
    title: 'Counterfeit Alert: Augmentin Duo 625 Duo Falsified Carton',
    medicineName: 'Augmentin Duo 625 Duo',
    batchNumber: 'AUG-44211',
    manufacturer: 'GlaxoSmithKline Pharmaceuticals',
    severity: 'high',
    details: 'Alert regarding packaging mismatched batches in circulation around regional drug markets. The fonts and layout are falsified.',
    publishDate: '2026-07-10T14:30:00Z'
  },
  {
    id: 'alt_003',
    title: 'Packaging Label Correction: Rosuvastatin Tablets 10mg',
    medicineName: 'Rosuvastatin Tablets 10mg',
    batchNumber: 'RSV-88220',
    manufacturer: 'Cipla Ltd.',
    severity: 'medium',
    details: 'Warning regarding font readability issues on the storage guidelines portion of the box. Active drug remains fully safe.',
    publishDate: '2026-07-05T09:00:00Z'
  }
];

export const alertService = {
  async getAlerts(): Promise<HealthAlert[]> {
    await delay(700);
    return MOCK_ALERTS;
  }
};

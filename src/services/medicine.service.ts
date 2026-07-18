import { MedicineReport, MedicineStatus } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// ── Type for the full ML API response ────────────────────────────────────────
export interface MLVerifyResponse {
  fileName: string;
  status: 'authentic' | 'suspicious' | 'counterfeit';
  confidenceScore: number;
  packagingMatch: boolean;
  warnings: string[];
  medicineName: string;
  manufacturer: string;
  batchNumber: string;
  barcode: string;
  expiryDate: string;
  activeIngredients: string[];
  storageInstructions: string;
  sideEffects: string[];
  dosageInstructions?: string;
}

// ── Seed mock data (used only if ML service is unreachable) ──────────────────
const MOCK_REPORTS: Record<string, MedicineReport> = {
  'med_001': {
    id: 'med_001',
    medicineName: 'Paracetamol IP 500mg',
    status: 'verified',
    confidenceScore: 98,
    manufacturer: 'GSK Pharmaceuticals India Ltd.',
    batchNumber: 'PCL-778902',
    expiryDate: '12/2028',
    barcode: '8901138510167',
    packagingMatch: true,
    activeIngredients: ['Paracetamol IP 500mg'],
    storageInstructions: 'Store below 30°C. Protect from light and moisture.',
    sideEffects: ['Nausea', 'Skin rash', 'Liver damage (in high dosage)'],
    warnings: ['Do not exceed the recommended dose.', 'Avoid alcohol consumption while taking this medication.'],
    scanDate: '2026-07-17T18:30:00Z'
  },
  'med_002': {
    id: 'med_002',
    medicineName: 'Augmentin Duo 625 Duo',
    status: 'suspicious',
    confidenceScore: 68,
    manufacturer: 'GlaxoSmithKline Pharmaceuticals',
    batchNumber: 'AUG-44211',
    expiryDate: '04/2027',
    barcode: '8901138830111',
    packagingMatch: false,
    activeIngredients: ['Amoxicillin Trihydrate IP 500mg', 'Potassium Clavulanate Diluted IP 125mg'],
    storageInstructions: 'Store in a dry place at or below 25°C. Keep container tightly closed.',
    sideEffects: ['Diarrhea', 'Thrush', 'Vomiting', 'Headache'],
    warnings: ['Packaging layout has incorrect CDSCO red line indicator.', 'Manufacturer print font does not match standard brand guidelines.', 'Perform manual audit immediately.'],
    scanDate: '2026-07-17T19:10:00Z'
  },
  'med_003': {
    id: 'med_003',
    medicineName: 'Rosuvastatin Tablets 10mg',
    status: 'counterfeit',
    confidenceScore: 94,
    manufacturer: 'Unknown / Falsified Lab',
    batchNumber: 'RSV-0099',
    expiryDate: '10/2026',
    barcode: '4002631221008',
    packagingMatch: false,
    activeIngredients: ['None detected or incorrect active ingredients'],
    storageInstructions: 'N/A',
    sideEffects: ['Severe toxicity risks', 'Uncontrolled cholesterol levels'],
    warnings: [
      'CRITICAL: Non-registered manufacturer details found on carton packaging.',
      'Active drug compound is missing from analysis.',
      'CDSCO database registers RSV-0099 as recalled/hazardous.',
      'Do not consume. Dispose of or hand over to regulatory authorities.'
    ],
    scanDate: '2026-07-17T19:25:00Z'
  }
};

// ── Status mapping ────────────────────────────────────────────────────────────
function mlStatusToMedicineStatus(s: MLVerifyResponse['status']): MedicineStatus {
  if (s === 'authentic') return 'verified';
  if (s === 'suspicious') return 'suspicious';
  return 'counterfeit';
}

function saveReport(report: MedicineReport): void {
  try {
    const saved = localStorage.getItem('medlens_scans') || '[]';
    const list: MedicineReport[] = JSON.parse(saved);
    list.unshift(report);
    localStorage.setItem('medlens_scans', JSON.stringify(list));
  } catch (_) {
    // localStorage unavailable (SSR guard)
  }
}

// ── Service ───────────────────────────────────────────────────────────────────
export const medicineService = {
  /**
   * Build a MedicineReport from a real ML API response.
   * Called by the scanner components after they upload an image.
   */
  async buildReportFromML(mlData: MLVerifyResponse): Promise<MedicineReport> {
    const newId = `scan_${Date.now()}`;
    const report: MedicineReport = {
      id: newId,
      medicineName:       mlData.medicineName,
      status:             mlStatusToMedicineStatus(mlData.status),
      confidenceScore:    mlData.confidenceScore,
      manufacturer:       mlData.manufacturer,
      batchNumber:        mlData.batchNumber,
      barcode:            mlData.barcode,
      expiryDate:         mlData.expiryDate,
      packagingMatch:     mlData.packagingMatch,
      activeIngredients:  mlData.activeIngredients,
      storageInstructions: mlData.storageInstructions,
      sideEffects:        mlData.sideEffects,
      warnings:           mlData.warnings,
      dosageInstructions:  mlData.dosageInstructions,
      scanDate:           new Date().toISOString(),
    };
    saveReport(report);
    return report;
  },

  /**
   * Fallback: simulate a scan result when the ML service is unreachable.
   */
  async scanMedicine(type: 'verified' | 'suspicious' | 'counterfeit'): Promise<MedicineReport> {
    await delay(2500);
    const base =
      type === 'suspicious' ? MOCK_REPORTS['med_002'] :
      type === 'counterfeit' ? MOCK_REPORTS['med_003'] :
      MOCK_REPORTS['med_001'];

    const newId = `scan_${Date.now()}`;
    const report: MedicineReport = { ...base, id: newId, scanDate: new Date().toISOString() };
    saveReport(report);
    return report;
  },

  async getReportById(id: string): Promise<MedicineReport | null> {
    await delay(300);
    try {
      const saved = localStorage.getItem('medlens_scans') || '[]';
      const list: MedicineReport[] = JSON.parse(saved);
      const found = list.find(r => r.id === id);
      if (found) return found;
    } catch (_) {}
    return MOCK_REPORTS[id] || MOCK_REPORTS['med_001'];
  },

  async getHistory(): Promise<MedicineReport[]> {
    await delay(400);
    try {
      const saved = localStorage.getItem('medlens_scans') || '[]';
      const list: MedicineReport[] = JSON.parse(saved);
      if (list.length === 0) {
        const initial = Object.values(MOCK_REPORTS);
        localStorage.setItem('medlens_scans', JSON.stringify(initial));
        return initial;
      }
      return list;
    } catch (_) {
      return Object.values(MOCK_REPORTS);
    }
  },

  async reportCounterfeit(id: string, details: { description: string; pharmacyName: string; location: string }): Promise<void> {
    await delay(1200);
    try {
      const saved = localStorage.getItem('medlens_scans') || '[]';
      const list: MedicineReport[] = JSON.parse(saved);
      const updated = list.map(r => r.id === id ? { ...r, reported: true } : r);
      localStorage.setItem('medlens_scans', JSON.stringify(updated));
    } catch (_) {}
  }
};

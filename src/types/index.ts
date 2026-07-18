export interface User {
  id: string;
  name: string;
  email: string;
  isGuest: boolean;
  avatarUrl?: string;
  language: string;
}

export type MedicineStatus = 'verified' | 'suspicious' | 'counterfeit';

export interface MedicineReport {
  id: string;
  medicineName: string;
  status: MedicineStatus;
  confidenceScore: number;
  manufacturer: string;
  batchNumber: string;
  expiryDate: string;
  barcode: string;
  packagingMatch: boolean;
  activeIngredients: string[];
  storageInstructions: string;
  sideEffects: string[];
  warnings: string[];
  scanDate: string;
  dosageInstructions?: string;
  reported?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  audioUrl?: string;
  isAudio?: boolean;
}

export interface HealthAlert {
  id: string;
  title: string;
  medicineName: string;
  batchNumber: string;
  manufacturer: string;
  severity: 'high' | 'medium' | 'low';
  details: string;
  publishDate: string;
}

export interface AppSettings {
  language: string;
  darkMode: boolean;
  notificationsEnabled: boolean;
}

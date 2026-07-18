import { create } from 'zustand';
import { User, MedicineReport, HealthAlert, AppSettings } from '../types';
import { authService } from '../services/auth.service';
import { medicineService, MLVerifyResponse } from '../services/medicine.service';
import { alertService } from '../services/alert.service';

interface AppState {
  user: User | null;
  history: MedicineReport[];
  alerts: HealthAlert[];
  settings: AppSettings;
  isLoading: boolean;
  error: string | null;
  
  // Auth Actions
  login: (email: string, passwordHash: string) => Promise<void>;
  loginGuest: () => Promise<void>;
  register: (name: string, email: string) => Promise<void>;
  logout: () => Promise<void>;
  setUserLanguage: (lang: string) => void;

  // History & Scan Actions
  fetchHistory: () => Promise<void>;
  scanMedicine: (type: 'verified' | 'suspicious' | 'counterfeit') => Promise<MedicineReport>;
  scanMedicineFromML: (mlData: MLVerifyResponse) => Promise<MedicineReport>;
  reportCounterfeit: (id: string, details: { description: string; pharmacyName: string; location: string }) => Promise<void>;

  // Alerts Actions
  fetchAlerts: () => Promise<void>;

  // Settings Actions
  updateSettings: (settings: Partial<AppSettings>) => void;
  clearError: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  user: null,
  history: [],
  alerts: [],
  settings: {
    language: 'en',
    darkMode: false,
    notificationsEnabled: true
  },
  isLoading: false,
  error: null,

  login: async (email, passwordHash) => {
    set({ isLoading: true, error: null });
    try {
      const user = await authService.login(email, passwordHash);
      set({ user, settings: { ...get().settings, language: user.language } });
    } catch (err: any) {
      set({ error: err.message || 'Login failed' });
      throw err;
    } finally {
      set({ isLoading: false });
    }
  },

  loginGuest: async () => {
    set({ isLoading: true, error: null });
    try {
      const user = await authService.loginGuest();
      set({ user, settings: { ...get().settings, language: user.language } });
    } catch (err: any) {
      set({ error: err.message || 'Guest login failed' });
    } finally {
      set({ isLoading: false });
    }
  },

  register: async (name, email) => {
    set({ isLoading: true, error: null });
    try {
      const user = await authService.register(name, email);
      set({ user });
    } catch (err: any) {
      set({ error: err.message || 'Registration failed' });
      throw err;
    } finally {
      set({ isLoading: false });
    }
  },

  logout: async () => {
    set({ isLoading: true });
    try {
      await authService.logout();
      set({ user: null });
    } catch (err: any) {
      set({ error: 'Logout failed' });
    } finally {
      set({ isLoading: false });
    }
  },

  setUserLanguage: (lang) => {
    set((state) => ({
      user: state.user ? { ...state.user, language: lang } : null,
      settings: { ...state.settings, language: lang }
    }));
  },

  fetchHistory: async () => {
    set({ isLoading: true });
    try {
      const history = await medicineService.getHistory();
      set({ history });
    } catch (err: any) {
      set({ error: 'Failed to fetch scan history' });
    } finally {
      set({ isLoading: false });
    }
  },

  scanMedicine: async (type) => {
    set({ isLoading: true, error: null });
    try {
      const report = await medicineService.scanMedicine(type);
      set((state) => ({ history: [report, ...state.history] }));
      return report;
    } catch (err: any) {
      set({ error: 'Scanning failed' });
      throw err;
    } finally {
      set({ isLoading: false });
    }
  },

  scanMedicineFromML: async (mlData) => {
    set({ isLoading: true, error: null });
    try {
      const report = await medicineService.buildReportFromML(mlData);
      set((state) => ({ history: [report, ...state.history] }));
      return report;
    } catch (err: any) {
      set({ error: 'Failed to build report from ML data' });
      throw err;
    } finally {
      set({ isLoading: false });
    }
  },

  reportCounterfeit: async (id, details) => {
    set({ isLoading: true });
    try {
      await medicineService.reportCounterfeit(id, details);
      // Refresh local copy
      const updatedHistory = get().history.map(r => r.id === id ? { ...r, reported: true } : r);
      set({ history: updatedHistory });
    } catch (err: any) {
      set({ error: 'Failed to report counterfeit medicine' });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchAlerts: async () => {
    set({ isLoading: true });
    try {
      const alerts = await alertService.getAlerts();
      set({ alerts });
    } catch (err: any) {
      set({ error: 'Failed to fetch alerts' });
    } finally {
      set({ isLoading: false });
    }
  },

  updateSettings: (newSettings) => {
    set((state) => ({
      settings: { ...state.settings, ...newSettings }
    }));
  },

  clearError: () => set({ error: null })
}));

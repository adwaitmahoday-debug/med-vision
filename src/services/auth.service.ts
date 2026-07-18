import { User } from '../types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.medlens.healthcare';

// Simulate api request helper
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const authService = {
  async login(email: string, passwordHash: string): Promise<User> {
    await delay(1200); // Simulate network latency
    
    // In production, this would do a:
    // const res = await fetch(`${API_URL}/api/auth/login`, { ... })
    
    if (email.includes('fake') || passwordHash === '') {
      throw new Error('Invalid email or password');
    }

    return {
      id: 'usr_87216',
      name: 'Dr. Arjun Sharma',
      email: email,
      isGuest: false,
      language: 'en',
      avatarUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=120'
    };
  },

  async register(name: string, email: string): Promise<User> {
    await delay(1500);
    return {
      id: 'usr_87217',
      name,
      email,
      isGuest: false,
      language: 'en'
    };
  },

  async loginGuest(): Promise<User> {
    await delay(800);
    return {
      id: `gst_${Math.random().toString(36).substr(2, 9)}`,
      name: 'Guest Citizen',
      email: 'guest@medlens.local',
      isGuest: true,
      language: 'hi' // Default guest to Hindi for wider accessibility
    };
  },

  async logout(): Promise<void> {
    await delay(500);
  }
};

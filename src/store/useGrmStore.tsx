import { create } from 'zustand';
import { parseMusicContracts, parsePartnerContracts, filterContracts, MusicContract } from '../server/api/utils/grmUtils';

interface GrmStore {
  musicText: string;
  partnerText: string;
  partners: string[];
  selectedPartner: string;
  date: string;
  contracts: MusicContract[];
  error: string;

  setMusicText: (musicText: string) => void;
  setPartnerText: (partnerText: string) => void;
  setSelectedPartner: (selectedPartner: string) => void;
  setDate: (date: string) => void;
  consultContracts: () => void;
}

const useGrmStore = create<GrmStore>((set, get) => ({
  musicText: '',
  partnerText: '',
  partners: [],
  selectedPartner: '',
  date: '',
  contracts: [],
  error: '',

  setMusicText: (musicText) => set({ musicText }),

  setPartnerText: (partnerText) => {
    try {
      const partners = parsePartnerContracts(partnerText).map(p => p.Partner);
      set({ partnerText, partners, error: '' });
    } catch {
      set({ error: 'Error processing partner file.' });
    }
  },

  setSelectedPartner: (selectedPartner) => set({ selectedPartner }),
  setDate: (date) => set({ date }),

  consultContracts: () => {
    const state = get();
    if (!state.musicText || !state.partnerText || !state.selectedPartner || !state.date) {
      set({ error: 'Missing required data.' });
      return;
    }
    try {
      const musicContracts = parseMusicContracts(state.musicText, state.selectedPartner);
      const filtered = filterContracts(musicContracts, state.date);
      set({ contracts: filtered, error: '' });
    } catch {
      set({ contracts: [], error: 'Error processing contracts.' });
    }
  }
}));

export default useGrmStore;

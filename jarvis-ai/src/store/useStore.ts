import { create } from 'zustand';

interface SystemStatus {
  cpu: number;
  gpu: number;
  ram: number;
  disk: number;
  temperature: number;
  network: number;
  internetSpeed: number;
}

interface VoiceState {
  isListening: boolean;
  isSpeaking: boolean;
  volume: number;
}

interface AppState {
  systemStatus: SystemStatus;
  voiceState: VoiceState;
  activeModule: string | null;
  sidebarOpen: boolean;
  notifications: Notification[];
  currentTime: Date;
  updateSystemStatus: (status: Partial<SystemStatus>) => void;
  setVoiceListening: (listening: boolean) => void;
  setVoiceSpeaking: (speaking: boolean) => void;
  setActiveModule: (moduleId: string | null) => void;
  toggleSidebar: () => void;
  addNotification: (notification: Notification) => void;
  removeNotification: (id: string) => void;
  updateTime: () => void;
}

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  timestamp: Date;
}

export const useStore = create<AppState>((set, get) => ({
  systemStatus: {
    cpu: 23,
    gpu: 45,
    ram: 62,
    disk: 78,
    temperature: 42,
    network: 100,
    internetSpeed: 950,
  },
  voiceState: {
    isListening: false,
    isSpeaking: false,
    volume: 80,
  },
  activeModule: null,
  sidebarOpen: true,
  notifications: [],
  currentTime: new Date(),

  updateSystemStatus: (status) => {
    set((state) => ({
      systemStatus: { ...state.systemStatus, ...status },
    }));
  },

  setVoiceListening: (listening) => {
    set((state) => ({
      voiceState: { ...state.voiceState, isListening: listening },
    }));
  },

  setVoiceSpeaking: (speaking) => {
    set((state) => ({
      voiceState: { ...state.voiceState, isSpeaking: speaking },
    }));
  },

  setActiveModule: (moduleId) => {
    set({ activeModule: moduleId });
  },

  toggleSidebar: () => {
    set((state) => ({ sidebarOpen: !state.sidebarOpen }));
  },

  addNotification: (notification) => {
    set((state) => ({
      notifications: [...state.notifications, notification],
    }));
  },

  removeNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    }));
  },

  updateTime: () => {
    set({ currentTime: new Date() });
  },
}));

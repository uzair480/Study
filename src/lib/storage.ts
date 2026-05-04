import { AppState, StudySession } from '../types';

const STORAGE_KEY = 'focusflow_state';

const initialState: AppState = {
  sessions: [],
  blockedApps: ['Instagram', 'TikTok', 'Twitter', 'Facebook', 'YouTube'],
  totalFocusTime: 0,
  streak: 0,
  lastSessionDate: null,
};

export const storage = {
  get: (): AppState => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return initialState;
    try {
      return JSON.parse(saved);
    } catch {
      return initialState;
    }
  },

  save: (state: AppState) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  },

  addSession: (session: StudySession) => {
    const state = storage.get();
    const updatedSessions = [...state.sessions, session];
    const totalFocusTime = state.totalFocusTime + (session.status === 'completed' ? session.duration : 0);
    
    // Streak logic
    const today = new Date().toDateString();
    let updatedStreak = state.streak;
    if (session.status === 'completed') {
      if (state.lastSessionDate !== today) {
        updatedStreak += 1;
      }
    }

    storage.save({
      ...state,
      sessions: updatedSessions,
      totalFocusTime,
      streak: updatedStreak,
      lastSessionDate: today,
    });
  }
};

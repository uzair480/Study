/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface StudySession {
  id: string;
  startTime: number;
  endTime: number;
  duration: number; // in minutes
  subject: string;
  status: 'completed' | 'abandoned';
}

export interface AppState {
  sessions: StudySession[];
  blockedApps: string[];
  totalFocusTime: number;
  streak: number;
  lastSessionDate: string | null;
}

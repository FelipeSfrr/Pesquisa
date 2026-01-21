export type Mood = 'very_sad' | 'sad' | 'neutral' | 'happy' | 'very_happy';

export interface SurveyResponse {
  id: string;
  respondentId: string; // O ID único do usuário
  createdAt: string;
  mood: Mood;
  csat: number; // 1 a 5
  email?: string;
  featureChoice?: string;
  comment?: string;
}

export interface RespondentGroup {
  respondentId: string;
  lastInteraction: string;
  responses: SurveyResponse[];
}
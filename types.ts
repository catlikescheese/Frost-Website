export interface RoadmapItem {
  id: string;
  date: string;
  title: string;
  description: string;
  status: 'upcoming' | 'active' | 'completed';
  extendedDescription?: string;
  features?: string[];
}

export interface IdeaSubmission {
  idea: string;
  feedback: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
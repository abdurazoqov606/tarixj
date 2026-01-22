
export interface Question {
  id: number;
  question: string;
  answer: string;
  category: string;
}

export enum GameState {
  IDLE = 'IDLE',
  SPINNING = 'SPINNING',
  QUESTION = 'QUESTION',
  FINISHED = 'FINISHED'
}

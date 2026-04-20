export type LeadershipStyle = 'autocratic' | 'democratic' | 'transformational' | 'laissez-faire' | 'servant';

export interface Answer {
  text: string;
  style: LeadershipStyle;
}

export interface Question {
  id: number;
  text: string;
  answers: Answer[];
}

export interface StyleResult {
  id: LeadershipStyle;
  name: string;
  description: string;
  longDescription: string;
  qualities: string[];
  pros: string[];
  cons: string[];
  imageSeed: string;
}

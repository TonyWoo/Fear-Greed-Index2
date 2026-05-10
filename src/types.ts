export interface FearGreedData {
  value: number;
  value_classification: string;
  timestamp: string;
  time_until_update?: string;
}

export interface FearGreedHistory {
  value: number;
  value_classification: string;
  timestamp: string;
}

export interface FearGreedResponse {
  name: string;
  data: FearGreedData[];
  metadata?: {
    error?: string;
  };
}

export const SENTIMENT_COLORS: Record<string, string> = {
  'Extreme Fear': '#ea3943',
  'Fear': '#f68a1c',
  'Neutral': '#f9d423',
  'Greed': '#93c54b',
  'Extreme Greed': '#3cb878',
};

export const SENTIMENT_GRADIENT: Record<string, string> = {
  'Extreme Fear': 'from-red-600 to-red-500',
  'Fear': 'from-orange-500 to-orange-400',
  'Neutral': 'from-yellow-400 to-yellow-300',
  'Greed': 'from-lime-500 to-lime-400',
  'Extreme Greed': 'from-green-500 to-green-400',
};

export const SENTIMENT_BG: Record<string, string> = {
  'Extreme Fear': 'bg-red-50 border-red-200',
  'Fear': 'bg-orange-50 border-orange-200',
  'Neutral': 'bg-yellow-50 border-yellow-200',
  'Greed': 'bg-lime-50 border-lime-200',
  'Extreme Greed': 'bg-green-50 border-green-200',
};

export const SENTIMENT_TEXT: Record<string, string> = {
  'Extreme Fear': 'text-red-700',
  'Fear': 'text-orange-700',
  'Neutral': 'text-yellow-700',
  'Greed': 'text-lime-700',
  'Extreme Greed': 'text-green-700',
};
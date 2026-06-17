export interface DetectiveCharacter {
  id: string;
  name: string;
  specialty: string;
  avatarUrl: string;
  description: string;
  perks: string;
}

export interface Option {
  text: string;
  feedback: string;
  isCorrect: boolean;
}

export interface Mission {
  id: string;
  title: string;
  theme: "privacy" | "copyright" | "etiquette" | "factcheck";
  description: string;
  options: Option[];
  badgeName: string;
  badgeIcon: string;
  points: number;
  hint: string;
  quote?: string;
  imageUrl?: string;
}

export interface StudentScore {
  studentName: string;
  privacyScore: number;
  copyrightScore: number;
  etiquetteScore: number;
  completedAt?: string;
}

export interface JournalContent {
  sectionId: string;
  title: string;
  subtitle: string;
  content: string;
}

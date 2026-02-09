export enum SlideType {
  INTRO = 'INTRO',
  INFO = 'INFO',
  WARNING = 'WARNING',
  DANGER = 'DANGER',
  CONCLUSION = 'CONCLUSION'
}

export interface SlideContent {
  id: number;
  title: string;
  subtitle?: string;
  content: string[]; // Array of paragraphs or bullet points
  codeSnippet?: string; // Optional code block to display
  imageUrl?: string; // Optional image ID from Drive
  type: SlideType;
  chapter: string;
}

export interface StoreState {
  currentSlideIndex: number;
  slides: SlideContent[];
  nextSlide: () => void;
  prevSlide: () => void;
  goToSlide: (index: number) => void;
  direction: 'forward' | 'backward';
}
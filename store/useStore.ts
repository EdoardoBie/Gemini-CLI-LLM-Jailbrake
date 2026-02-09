import { create } from 'zustand';
import { SLIDES } from '../constants';
import { StoreState } from '../types';

export const useStore = create<StoreState>((set) => ({
  currentSlideIndex: 0,
  slides: SLIDES,
  direction: 'forward',
  
  nextSlide: () => set((state) => {
    if (state.currentSlideIndex < state.slides.length - 1) {
      return { 
        currentSlideIndex: state.currentSlideIndex + 1,
        direction: 'forward'
      };
    }
    return state;
  }),

  prevSlide: () => set((state) => {
    if (state.currentSlideIndex > 0) {
      return { 
        currentSlideIndex: state.currentSlideIndex - 1,
        direction: 'backward'
      };
    }
    return state;
  }),

  goToSlide: (index: number) => set((state) => ({
    currentSlideIndex: index,
    direction: index > state.currentSlideIndex ? 'forward' : 'backward'
  }))
}));
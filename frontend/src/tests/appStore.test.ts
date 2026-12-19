import { describe, it, expect, beforeEach } from 'vitest';
import { useAppStore } from '../store/appStore';

describe('ScrapSetu Frontend AppStore', () => {
  beforeEach(() => {
    useAppStore.setState({ language: 'en', isScrapVisionOpen: false });
  });

  it('defaults to English language and closed ScrapVision modal', () => {
    const state = useAppStore.getState();
    expect(state.language).toBe('en');
    expect(state.isScrapVisionOpen).toBe(false);
  });

  it('switches language immediately between English and Hindi', () => {
    useAppStore.getState().setLanguage('hi');
    expect(useAppStore.getState().language).toBe('hi');

    useAppStore.getState().setLanguage('en');
    expect(useAppStore.getState().language).toBe('en');
  });

  it('opens and closes the ScrapVision inspection modal', () => {
    useAppStore.getState().openScrapVision();
    expect(useAppStore.getState().isScrapVisionOpen).toBe(true);

    useAppStore.getState().closeScrapVision();
    expect(useAppStore.getState().isScrapVisionOpen).toBe(false);
  });
});

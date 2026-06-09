import { Injectable, signal, computed, effect } from '@angular/core';

export type Theme = 'dark' | 'light';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly STORAGE_KEY = 'portfolio-theme';
  readonly currentTheme = signal<Theme>(this.getSavedTheme() || 'dark');
  readonly isDark = computed(() => this.currentTheme() === 'dark');

  constructor() {
    effect(() => {
      const theme = this.currentTheme();
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem(this.STORAGE_KEY, theme);
    });
  }

  toggleTheme(): void {
    this.currentTheme.set(this.isDark() ? 'light' : 'dark');
  }

  private getSavedTheme(): Theme | null {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    return (saved === 'dark' || saved === 'light') ? saved : null;
  }
}

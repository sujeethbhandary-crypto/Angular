import { Component, DOCUMENT, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

type Theme = 'light' | 'dark';

@Component({
  selector: 'app-theme-toggle',
  imports: [],
  templateUrl: './theme-toggle.html',
  styleUrl: './theme-toggle.css',
})
export class ThemeToggle {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  theme = signal<Theme>('light');

  constructor() {
    if (!this.isBrowser) {
      return;
    }
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') {
      this.theme.set(saved);
      this.document.documentElement.setAttribute('data-theme', saved);
    } else if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      this.theme.set('dark');
    }
  }

  toggle() {
    const next: Theme = this.theme() === 'light' ? 'dark' : 'light';
    this.theme.set(next);
    if (this.isBrowser) {
      this.document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    }
  }
}

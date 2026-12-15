import { TestBed } from '@angular/core/testing';

import { ThemeToggle } from './theme-toggle';

function stubMatchMedia(dark: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => ({
      matches: dark && query === '(prefers-color-scheme: dark)',
      media: query,
    })),
  );
}

async function render() {
  const fixture = TestBed.createComponent(ThemeToggle);
  await fixture.whenStable();
  const button = (fixture.nativeElement as HTMLElement).querySelector(
    'button.theme-toggle',
  ) as HTMLButtonElement;
  return { fixture, button };
}

describe('ThemeToggle', () => {
  beforeEach(async () => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    await TestBed.configureTestingModule({
      imports: [ThemeToggle],
    }).compileComponents();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  it('follows a dark OS theme without setting data-theme', async () => {
    stubMatchMedia(true);
    const { button } = await render();
    expect(button.textContent?.trim()).toBe('Light mode');
    expect(button.getAttribute('aria-label')).toBe('Switch to light mode');
    expect(document.documentElement.hasAttribute('data-theme')).toBe(false);
  });

  it('follows a light OS theme', async () => {
    stubMatchMedia(false);
    const { button } = await render();
    expect(button.textContent?.trim()).toBe('Dark mode');
    expect(button.getAttribute('aria-label')).toBe('Switch to dark mode');
    expect(document.documentElement.hasAttribute('data-theme')).toBe(false);
  });

  it('switches theme on click and saves it', async () => {
    stubMatchMedia(false);
    const { fixture, button } = await render();

    button.click();
    await fixture.whenStable();
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(button.textContent?.trim()).toBe('Light mode');
    expect(button.getAttribute('aria-label')).toBe('Switch to light mode');

    button.click();
    await fixture.whenStable();
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');
    expect(button.textContent?.trim()).toBe('Dark mode');
    expect(button.getAttribute('aria-label')).toBe('Switch to dark mode');
  });

  it('applies a saved choice over the OS theme', async () => {
    stubMatchMedia(false);
    localStorage.setItem('theme', 'dark');
    const { button } = await render();
    expect(button.textContent?.trim()).toBe('Light mode');
    expect(button.getAttribute('aria-label')).toBe('Switch to light mode');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });
});

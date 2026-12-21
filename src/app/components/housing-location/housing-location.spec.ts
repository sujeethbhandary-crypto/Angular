import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { HousingLocation } from './housing-location';
import { HousingLocationInfo } from '../../models/housing-location-info';

describe('HousingLocation', () => {
  let component: HousingLocation;
  let fixture: ComponentFixture<HousingLocation>;

  const location: HousingLocationInfo = {
    id: 1,
    name: 'Test Homes',
    city: 'Chicago',
    state: 'IL',
    photo: 'test.jpg',
    availableUnits: 2,
    wifi: true,
    laundry: false,
    deleted: false,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HousingLocation],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HousingLocation);
    fixture.componentRef.setInput('location', location);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show the laundry badge when laundry is available', async () => {
    fixture.componentRef.setInput('location', { ...location, laundry: true });
    await fixture.whenStable();

    const badge: HTMLImageElement | null = fixture.nativeElement.querySelector('img.laundry-icon');
    expect(badge).not.toBeNull();
    expect(badge!.getAttribute('alt')).toBe('Laundry available');
    expect(badge!.getAttribute('src')).toMatch(/\/public\/laundry\.svg$/);
  });

  it('should not show the laundry badge when laundry is unavailable', async () => {
    fixture.componentRef.setInput('location', { ...location, laundry: false });
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('img.laundry-icon')).toBeNull();
  });

  it('should show the plural units text when several units are available', async () => {
    fixture.componentRef.setInput('location', { ...location, availableUnits: 4 });
    await fixture.whenStable();

    const units: HTMLElement | null = fixture.nativeElement.querySelector('.listing-units');
    expect(units?.textContent?.trim()).toBe('4 units available');
  });

  it('should show the singular units text when one unit is available', async () => {
    fixture.componentRef.setInput('location', { ...location, availableUnits: 1 });
    await fixture.whenStable();

    const units: HTMLElement | null = fixture.nativeElement.querySelector('.listing-units');
    expect(units?.textContent?.trim()).toBe('1 unit available');
  });

  it('should show no units text when no units are available', async () => {
    fixture.componentRef.setInput('location', { ...location, availableUnits: 0 });
    await fixture.whenStable();

    const units: HTMLElement | null = fixture.nativeElement.querySelector('.listing-units');
    expect(units?.textContent?.trim()).toBe('No units available');
  });
});

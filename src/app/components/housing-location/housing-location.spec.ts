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
});

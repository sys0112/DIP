import { TestBed } from '@angular/core/testing';

import { RainfallForecastService } from './rainfall-forecast.service';

describe('RainfallForecastService', () => {
  let service: RainfallForecastService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RainfallForecastService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

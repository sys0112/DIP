import { TestBed } from '@angular/core/testing';

import { CoronaHttpService } from './corona-http.service';

describe('CoronaService', () => {
  let service: CoronaHttpService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CoronaHttpService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

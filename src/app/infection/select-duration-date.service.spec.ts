import { TestBed } from '@angular/core/testing';

import { SelectDurationDateService } from './select-duration-date.service';

describe('SelectDurationDateService', () => {
  let service: SelectDurationDateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SelectDurationDateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

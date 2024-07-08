import { TestBed } from '@angular/core/testing';

import { LocaInfoService } from './loca-info.service';

describe('LocaInfoService', () => {
  let service: LocaInfoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LocaInfoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

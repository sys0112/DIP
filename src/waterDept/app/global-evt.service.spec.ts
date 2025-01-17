import { TestBed } from '@angular/core/testing';

import { GlobalEvtService } from './global-evt.service';

describe('GlobalEvtService', () => {
  let service: GlobalEvtService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GlobalEvtService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

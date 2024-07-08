import { TestBed } from '@angular/core/testing';

import { SignHttpService } from './sign-http.service';

describe('SignHttpService', () => {
  let service: SignHttpService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SignHttpService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

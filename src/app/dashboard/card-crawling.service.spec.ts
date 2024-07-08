import { TestBed } from '@angular/core/testing';

import { CrawlingHttpService } from './crawling-http.service';

describe('CardCrawlingService', () => {
  let service: CrawlingHttpService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CrawlingHttpService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

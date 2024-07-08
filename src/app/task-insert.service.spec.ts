import { TestBed } from '@angular/core/testing';

import { TaskInsertService } from './task-insert.service';

describe('TaskInsertService', () => {
  let service: TaskInsertService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskInsertService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

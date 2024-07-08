import { TestBed } from '@angular/core/testing';

import { TaskHttpInsertService } from './task-http-insert.service';

describe('TaskInsertService', () => {
  let service: TaskHttpInsertService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskHttpInsertService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

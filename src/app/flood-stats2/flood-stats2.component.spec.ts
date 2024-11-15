import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FloodStats2Component } from './flood-stats2.component';

describe('FloodStats2Component', () => {
  let component: FloodStats2Component;
  let fixture: ComponentFixture<FloodStats2Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FloodStats2Component]
    });
    fixture = TestBed.createComponent(FloodStats2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

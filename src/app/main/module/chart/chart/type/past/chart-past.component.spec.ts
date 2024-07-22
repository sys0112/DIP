import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChartPastComponent } from './chart-past.component';

describe('ChartTemplateComponent', () => {
  let component: ChartPastComponent;
  let fixture: ComponentFixture<ChartPastComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChartPastComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChartPastComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

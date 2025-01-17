import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChartDetailComponent } from './chart.component';

describe('ChartComponent', () => {
  let component: ChartDetailComponent;
  let fixture: ComponentFixture<ChartDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChartDetailComponent ]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ChartDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

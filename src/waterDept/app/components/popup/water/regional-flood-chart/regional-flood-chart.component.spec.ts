import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopupFloodChartComponent } from './regional-flood-chart.component';

describe('PopupFloodChartComponent', () => {
  let component: PopupFloodChartComponent;
  let fixture: ComponentFixture<PopupFloodChartComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PopupFloodChartComponent]
    });
    fixture = TestBed.createComponent(PopupFloodChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

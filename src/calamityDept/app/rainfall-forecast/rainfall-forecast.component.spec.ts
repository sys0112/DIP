import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RainfallForecastComponent } from './rainfall-forecast.component';

describe('RainfallForecastComponent', () => {
  let component: RainfallForecastComponent;
  let fixture: ComponentFixture<RainfallForecastComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RainfallForecastComponent]
    });
    fixture = TestBed.createComponent(RainfallForecastComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

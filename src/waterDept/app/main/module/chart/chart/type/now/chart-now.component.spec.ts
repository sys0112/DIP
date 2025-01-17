import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChartNowComponent } from './chart-now.component';

describe('ChartNowComponent', () => {
  let component: ChartNowComponent;
  let fixture: ComponentFixture<ChartNowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChartNowComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChartNowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

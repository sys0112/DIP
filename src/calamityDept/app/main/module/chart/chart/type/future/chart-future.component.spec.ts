import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChartFutureComponent } from './chart-future.component';

describe('ChartFutureComponent', () => {
  let component: ChartFutureComponent;
  let fixture: ComponentFixture<ChartFutureComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChartFutureComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChartFutureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

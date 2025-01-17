import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopupStatisticsComponent } from './statistics.component';

describe('PopupStatisticsComponent', () => {
  let component: PopupStatisticsComponent;
  let fixture: ComponentFixture<PopupStatisticsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PopupStatisticsComponent]
    });
    fixture = TestBed.createComponent(PopupStatisticsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

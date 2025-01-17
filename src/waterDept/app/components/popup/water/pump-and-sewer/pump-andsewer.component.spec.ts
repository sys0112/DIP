import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopupPumpAndSewerComponent } from './pump-and-sewer.component';

describe('PopupPumpAndSewerComponent', () => {
  let component: PopupPumpAndSewerComponent;
  let fixture: ComponentFixture<PopupPumpAndSewerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PopupPumpAndSewerComponent]
    });
    fixture = TestBed.createComponent(PopupPumpAndSewerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopupEmergencyContactsComponent } from './emergency-contacts.component';

describe('EmergencyContactsComponent', () => {
  let component: PopupEmergencyContactsComponent;
  let fixture: ComponentFixture<PopupEmergencyContactsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PopupEmergencyContactsComponent]
    });
    fixture = TestBed.createComponent(PopupEmergencyContactsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

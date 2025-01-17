import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalEditEmergencyContactsComponent } from './edit-emergency-contacts.component';

describe('ModalEditEmergencyContactsComponent', () => {
  let component: ModalEditEmergencyContactsComponent;
  let fixture: ComponentFixture<ModalEditEmergencyContactsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModalEditEmergencyContactsComponent]
    });
    fixture = TestBed.createComponent(ModalEditEmergencyContactsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

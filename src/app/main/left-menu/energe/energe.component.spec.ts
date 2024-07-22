import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnergeComponent } from './energe.component';

describe('EnergeComponent', () => {
  let component: EnergeComponent;
  let fixture: ComponentFixture<EnergeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EnergeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EnergeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

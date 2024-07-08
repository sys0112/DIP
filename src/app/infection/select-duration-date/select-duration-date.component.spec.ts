import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectDurationDateComponent } from './select-duration-date.component';

describe('SelectDurationDateComponent', () => {
  let component: SelectDurationDateComponent;
  let fixture: ComponentFixture<SelectDurationDateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SelectDurationDateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SelectDurationDateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

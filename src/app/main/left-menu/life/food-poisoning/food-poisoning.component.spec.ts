import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FoodPoisoningComponent } from './food-poisoning.component';

describe('FoodPoisoningComponent', () => {
  let component: FoodPoisoningComponent;
  let fixture: ComponentFixture<FoodPoisoningComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FoodPoisoningComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FoodPoisoningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

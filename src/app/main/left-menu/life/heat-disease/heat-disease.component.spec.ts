import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeatDiseaseComponent } from './heat-disease.component';

describe('HeatDiseaseComponent', () => {
  let component: HeatDiseaseComponent;
  let fixture: ComponentFixture<HeatDiseaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HeatDiseaseComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeatDiseaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

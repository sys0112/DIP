import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LungDiseaseComponent } from './lung-disease.component';

describe('LungDiseaseComponent', () => {
  let component: LungDiseaseComponent;
  let fixture: ComponentFixture<LungDiseaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LungDiseaseComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LungDiseaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

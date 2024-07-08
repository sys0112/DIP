import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InfectionSettingComponent } from './infection-setting.component';

describe('InfectionSettingComponent', () => {
  let component: InfectionSettingComponent;
  let fixture: ComponentFixture<InfectionSettingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InfectionSettingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InfectionSettingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

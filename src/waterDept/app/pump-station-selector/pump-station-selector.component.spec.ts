import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PumpStationSelectorComponent } from './pump-station-selector.component';

describe('PumpStationSelectorComponent', () => {
  let component: PumpStationSelectorComponent;
  let fixture: ComponentFixture<PumpStationSelectorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PumpStationSelectorComponent]
    });
    fixture = TestBed.createComponent(PumpStationSelectorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

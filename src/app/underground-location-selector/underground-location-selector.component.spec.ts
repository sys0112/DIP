import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UndergroundLocationSelectorComponent } from './underground-location-selector.component';

describe('UndergroundLocationSelectorComponent', () => {
  let component: UndergroundLocationSelectorComponent;
  let fixture: ComponentFixture<UndergroundLocationSelectorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UndergroundLocationSelectorComponent]
    });
    fixture = TestBed.createComponent(UndergroundLocationSelectorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopupCctvPoiComponent } from './cctv-poi.component';

describe('PopupCctvPoiComponent', () => {
  let component: PopupCctvPoiComponent;
  let fixture: ComponentFixture<PopupCctvPoiComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PopupCctvPoiComponent]
    });
    fixture = TestBed.createComponent(PopupCctvPoiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

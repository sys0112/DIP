import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CctvPoiComponent } from './cctv-poi.component';

describe('CctvPoiComponent', () => {
  let component: CctvPoiComponent;
  let fixture: ComponentFixture<CctvPoiComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CctvPoiComponent]
    });
    fixture = TestBed.createComponent(CctvPoiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

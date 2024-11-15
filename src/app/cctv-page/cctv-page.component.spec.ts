import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CctvPageComponent } from './cctv-page.component';

describe('CctvPageComponent', () => {
  let component: CctvPageComponent;
  let fixture: ComponentFixture<CctvPageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CctvPageComponent]
    });
    fixture = TestBed.createComponent(CctvPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

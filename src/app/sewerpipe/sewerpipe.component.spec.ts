import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SewerpipeComponent } from './sewerpipe.component';

describe('SewerpipeComponent', () => {
  let component: SewerpipeComponent;
  let fixture: ComponentFixture<SewerpipeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SewerpipeComponent]
    });
    fixture = TestBed.createComponent(SewerpipeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

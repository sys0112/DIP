import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApoplexyComponent } from './apoplexy.component';

describe('ApoplexyComponent', () => {
  let component: ApoplexyComponent;
  let fixture: ComponentFixture<ApoplexyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ApoplexyComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApoplexyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

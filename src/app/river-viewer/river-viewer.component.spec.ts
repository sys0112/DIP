import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RiverViewerComponent } from './river-viewer.component';

describe('RiverViewerComponent', () => {
  let component: RiverViewerComponent;
  let fixture: ComponentFixture<RiverViewerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RiverViewerComponent]
    });
    fixture = TestBed.createComponent(RiverViewerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

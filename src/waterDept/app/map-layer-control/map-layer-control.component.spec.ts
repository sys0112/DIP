import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapLayerControlComponent } from './map-layer-control.component';

describe('MapLayerControlComponent', () => {
  let component: MapLayerControlComponent;
  let fixture: ComponentFixture<MapLayerControlComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MapLayerControlComponent]
    });
    fixture = TestBed.createComponent(MapLayerControlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

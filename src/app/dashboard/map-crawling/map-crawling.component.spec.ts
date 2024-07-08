import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapCrawlingComponent } from './map-crawling.component';

describe('MapCrawlingComponent', () => {
  let component: MapCrawlingComponent;
  let fixture: ComponentFixture<MapCrawlingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MapCrawlingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MapCrawlingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

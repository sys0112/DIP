import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThunderStormComponent } from './thunder-storm.component';

describe('ThunderStormComponent', () => {
  let component: ThunderStormComponent;
  let fixture: ComponentFixture<ThunderStormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ThunderStormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ThunderStormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

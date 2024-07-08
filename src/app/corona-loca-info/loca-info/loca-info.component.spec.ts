import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LocaInfoComponent } from './loca-info.component';

describe('LocaInfoComponent', () => {
  let component: LocaInfoComponent;
  let fixture: ComponentFixture<LocaInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LocaInfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LocaInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

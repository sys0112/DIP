import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoveAnalsMenuComponent } from './move-anals-menu.component';

describe('MoveAnalsMenuComponent', () => {
  let component: MoveAnalsMenuComponent;
  let fixture: ComponentFixture<MoveAnalsMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MoveAnalsMenuComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MoveAnalsMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

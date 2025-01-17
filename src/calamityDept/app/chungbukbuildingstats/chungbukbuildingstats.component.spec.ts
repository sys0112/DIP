import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChungbukbuildingstatsComponent } from './chungbukbuildingstats.component';

describe('ChungbukbuildingstatsComponent', () => {
  let component: ChungbukbuildingstatsComponent;
  let fixture: ComponentFixture<ChungbukbuildingstatsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ChungbukbuildingstatsComponent]
    });
    fixture = TestBed.createComponent(ChungbukbuildingstatsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

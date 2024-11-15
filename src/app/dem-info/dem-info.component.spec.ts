import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemInfoComponent } from './dem-info.component';

describe('DemInfoComponent', () => {
  let component: DemInfoComponent;
  let fixture: ComponentFixture<DemInfoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DemInfoComponent]
    });
    fixture = TestBed.createComponent(DemInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

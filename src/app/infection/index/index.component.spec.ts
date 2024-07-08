import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InfectionIndexComponent } from './infection-index.component';

describe('IndexComponent', () => {
  let component: InfectionIndexComponent;
  let fixture: ComponentFixture<InfectionIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InfectionIndexComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InfectionIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

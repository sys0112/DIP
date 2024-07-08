import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardCrawlingComponent } from './card-crawling.component';

describe('CardCrawlingComponent', () => {
  let component: CardCrawlingComponent;
  let fixture: ComponentFixture<CardCrawlingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CardCrawlingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CardCrawlingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

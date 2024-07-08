import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableCrawlingComponent } from './table-crawling.component';

describe('TableCrawlingComponent', () => {
  let component: TableCrawlingComponent;
  let fixture: ComponentFixture<TableCrawlingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TableCrawlingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TableCrawlingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

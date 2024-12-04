import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UrbanfloodComponent } from './urbanflood.component';

describe('UrbanfloodComponent', () => {
    let component: UrbanfloodComponent;
    let fixture: ComponentFixture<UrbanfloodComponent>;
  
    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [UrbanfloodComponent]
      });
      fixture = TestBed.createComponent(UrbanfloodComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });
  
    it('should create', () => {
      expect(component).toBeTruthy();
    });
});
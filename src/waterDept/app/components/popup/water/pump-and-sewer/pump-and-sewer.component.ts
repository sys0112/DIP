import { Component, OnInit, Input } from '@angular/core';
import { GlobalEvtService } from 'src/app/global-evt.service';

@Component({
  selector: 'app-popup-pumpAndSewer',
  templateUrl: './pump-and-sewer.component.html',
  styleUrls: ['./pump-and-sewer.component.css']
})
export class PopupPumpAndSewerComponent implements OnInit {

  constructor(
    public globalEvtSvc: GlobalEvtService
  ) { }

  @Input() viewer: any;

  isPopupVisible: boolean = false;

  ngOnInit() {
    this.globalEvtSvc.DeptNameEvt.subscribe((evt) => {
      this.isPopupVisible = (evt == 'waterDept');
    })
  }

  showStatsPopup() {
    this.isPopupVisible = !this.isPopupVisible;
  }

  closeModal(event: MouseEvent) {
    if (
      (event.target as HTMLElement).classList.contains('close-button')
    ) {
      this.isPopupVisible = false;
    }
  }
}

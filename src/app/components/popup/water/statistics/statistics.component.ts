import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Color, ScaleType } from '@swimlane/ngx-charts';
import { GlobalEvtService } from 'src/app/global-evt.service';


interface RegionStats {
  region: string;
  drainage: number;
  pump: number;
  inlet: number;
}

@Component({
  selector: 'app-popup-statistics',
  templateUrl: './statistics.component.html',
  styleUrls: ['./statistics.component.css']
})
export class PopupStatisticsComponent implements OnInit {

  isPopupVisible: boolean = false;
  showDamLevels: boolean = false;

  isModalVisible = false;
  selectedYear = '2024';
  ScaleType = ScaleType;
  chartData: any;

  colorScheme: Color = {
    name: 'custom',
    selectable: true,
    group: ScaleType.Ordinal,
    domain: ['#8884d8', '#82ca9d', '#ffc658']
  };
  
  constructor(
    public globalEvtSvc: GlobalEvtService
  ) { }

  ngOnInit() {
    this.globalEvtSvc.DeptNameEvt.subscribe((evt) => {
      this.isPopupVisible = (evt == 'waterDept');
    })

    this.globalEvtSvc.menuEvt.subscribe((evt) => {
      if(evt == 'Statistics' && this.isPopupVisible) {
        this.isPopupVisible = false;
      }
      else if(evt == 'Statistics') {
        this.isPopupVisible = true;
      }
    })
  }

  setMenu(menuType: string) {
    this.globalEvtSvc.menuEvt.emit(menuType);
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

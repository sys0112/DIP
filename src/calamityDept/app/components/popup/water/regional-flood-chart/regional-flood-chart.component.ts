import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Color, ScaleType } from '@swimlane/ngx-charts';
import { GlobalEvtService } from 'src/app/global-evt.service';


interface RegionStats {
  region: string;
  drainage: number;
  pump: number;
  inlet: number;
}

interface YearlyData {
  [key: string]: RegionStats[];
}

@Component({
  selector: 'app-popup-floodChart',
  templateUrl: './regional-flood-chart.component.html',
  styleUrls: ['./regional-flood-chart.component.css']
})
export class PopupFloodChartComponent implements OnInit {

  constructor(
    private cdr: ChangeDetectorRef,
    public globalEvtSvc: GlobalEvtService
  ) { }

  isPopupVisible: boolean = false;
  showDamLevels: boolean = false;
  selectedYear = '2024';
  ScaleType = ScaleType;
  chartData: any;

  colorScheme: Color = {
    name: 'custom',
    selectable: true,
    group: ScaleType.Ordinal,
    domain: ['#8884d8', '#82ca9d', '#ffc658']
  };

  waterStats: YearlyData = {
    '2023': [
      { region: '청주시', drainage: 8, pump: 5, inlet: 120 },
      { region: '증평군', drainage: 2, pump: 1, inlet: 45 },
      { region: '제천시, 장락동', drainage: 1, pump: 1, inlet: 85 },
      { region: '보은2, 삼산, 이평', drainage: 1, pump: 0, inlet: 30 },
      { region: '진천1, 백곡', drainage: 1, pump: 0, inlet: 25 },
      { region: '음성1, 신양', drainage: 0, pump: 2, inlet: 40 },
      { region: '음성1, 학장', drainage: 0, pump: 1, inlet: 35 }
    ],
    '2024': [
      { region: '청주시', drainage: 9, pump: 6, inlet: 150 },
      { region: '증평군', drainage: 3, pump: 2, inlet: 55 },
      { region: '제천시, 장락동', drainage: 1, pump: 1, inlet: 93 },
      { region: '보은2, 삼산, 이평', drainage: 1, pump: 0, inlet: 35 },
      { region: '진천1, 백곡', drainage: 1, pump: 0, inlet: 30 },
      { region: '음성1, 신양', drainage: 0, pump: 2, inlet: 45 },
      { region: '음성1, 학장', drainage: 0, pump: 2, inlet: 40 }
    ]
  };

  ngOnInit() {
    this.globalEvtSvc.DeptNameEvt.subscribe((evt) => {
      this.isPopupVisible = false;
    });

    this.globalEvtSvc.menuEvt.subscribe((evt) => {
      if(evt == 'regionalFloodChart') {
        this.isPopupVisible = true;
        this.showStatsModal();
      }
      else {
        this.isPopupVisible = false;
      }
    })
  }

  getCurrentYearData(): RegionStats[] {
    return this.waterStats[this.selectedYear];
  }

  onYearChange() {
    this.updateChartData();
  }

  showStatsModal() {
    this.isPopupVisible = true;
    setTimeout(() => {
      this.updateChartData();
      this.cdr.detectChanges();
    });
  }

  updateChartData() {
    const data = this.getCurrentYearData();
    this.chartData = [
      {
        name: '배수분구',
        series: data.map(item => ({
          name: item.region.split(',')[0],
          value: item.drainage
        }))
      },
      {
        name: '배수펌프',
        series: data.map(item => ({
          name: item.region.split(',')[0],
          value: item.pump
        }))
      },
      {
        name: '우수받이',
        series: data.map(item => ({
          name: item.region.split(',')[0],
          value: item.inlet
        }))
      }
    ];
  }

  closeModal(event: MouseEvent) {
    if (
      (event.target as HTMLElement).classList.contains('close-button')
    ) {
      this.isPopupVisible = false;
    }
  }
}

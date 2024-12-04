// chungbuk-building-stats.component.ts
import { Component, ChangeDetectorRef, OnInit, OnDestroy } from '@angular/core';
import { Color, ScaleType } from '@swimlane/ngx-charts';
import { GlobalEvtService } from '../global-evt.service';

interface BuildingStats {
  region: string;
  totalBuildings: number;
  over30Years: number;
  over30YearsPercent: number;
}

@Component({
  selector: 'app-building-stats',
  templateUrl: './chungbukbuildingstats.component.html',
  styleUrls: ['./chungbukbuildingstats.component.css']
})
export class ChungbukBuildingStatsComponent  implements OnInit, OnDestroy {
  isModalVisible = false;

  buildingStats: BuildingStats[] = [
    { region: '청주시 상당구', totalBuildings: 29358, over30Years: 13512, over30YearsPercent: (13512/29358)*100 },
    { region: '청주시 서원구', totalBuildings: 23583, over30Years: 10247, over30YearsPercent: (10247/23583)*100 },
    { region: '청주시 흥덕구', totalBuildings: 32383, over30Years: 12104, over30YearsPercent: (12104/32383)*100 },
    { region: '청주시 청원구', totalBuildings: 31449, over30Years: 11813, over30YearsPercent: (11813/31449)*100 },
    { region: '충주시', totalBuildings: 54649, over30Years: 23963, over30YearsPercent: (23963/54649)*100 },
    { region: '제천시', totalBuildings: 40346, over30Years: 18067, over30YearsPercent: (18067/40346)*100 },
    { region: '보은군', totalBuildings: 22573, over30Years: 11235, over30YearsPercent: (11235/22573)*100 },
    { region: '옥천군', totalBuildings: 24404, over30Years: 12127, over30YearsPercent: (12127/24404)*100 },
    { region: '영동군', totalBuildings: 29716, over30Years: 3319, over30YearsPercent: (3319/29716)*100 },
    { region: '증평군', totalBuildings: 8312, over30Years: 3666, over30YearsPercent: (3666/8312)*100 },
    { region: '진천군', totalBuildings: 23782, over30Years: 9593, over30YearsPercent: (9593/23782)*100 },
    { region: '괴산군', totalBuildings: 26377, over30Years: 8697, over30YearsPercent: (8697/26377)*100 },
    { region: '음성군', totalBuildings: 41397, over30Years: 13242, over30YearsPercent: (13242/41397)*100 },
    { region: '단양군', totalBuildings: 17119, over30Years: 8475, over30YearsPercent: (8475/17119)*100 }
  ];

  colorScheme: Color = {
    name: 'custom',
    selectable: true,
    group: ScaleType.Ordinal,
    domain: ['#4e79a7', '#f28e2c']
  };
  width: number = 800;
  private resizeObserver: ResizeObserver;

  constructor(
    private cdr: ChangeDetectorRef,
    public globalEvtSvc: GlobalEvtService
  ) {
    this.resizeObserver = new ResizeObserver(entries => {
      for (let entry of entries) {
        const chartContainer = document.querySelector('.chart-container');
        if (chartContainer) {
          this.width = chartContainer.clientWidth;
          this.cdr.detectChanges();
        }
      }
    });
  }

  ngOnInit(): void {
    // 차트 컨테이너 관찰 시작
    const chartContainer = document.querySelector('.chart-container');
    if (chartContainer) {
      this.resizeObserver.observe(chartContainer);
    }
    
    this.globalEvtSvc.DeptNameEvt.subscribe((evt) => {
      this.isModalVisible = false;
    });

    this.globalEvtSvc.menuEvt.subscribe((evt) => {
      if(evt == 'buildingStats') {
        this.isModalVisible = true;
        this.showStatsModal();
      }
      else {
        this.isModalVisible = false;
      }
    })
  }

  ngOnDestroy(): void {
    this.resizeObserver.disconnect();
    }

  get chartData() {
    return [
      {
        name: '전체 건축물',
        series: this.buildingStats.map(item => ({
          name: item.region,
          value: item.totalBuildings
        }))
      },
      {
        name: '30년 이상',
        series: this.buildingStats.map(item => ({
          name: item.region,
          value: item.over30Years
        }))
      }
    ];
  }

  getTotalBuildings(): number {
    return this.buildingStats.reduce((sum, stat) => sum + stat.totalBuildings, 0);
  }

  getTotalOver30Years(): number {
    return this.buildingStats.reduce((sum, stat) => sum + stat.over30Years, 0);
  }

  getAverageOver30YearsPercent(): number {
    const total = this.getTotalBuildings();
    const over30 = this.getTotalOver30Years();
    return (over30 / total) * 100;
  }

  showStatsModal() {
    this.isModalVisible = true;
    setTimeout(() => {
      const chartContainer = document.querySelector('.chart-container');
      if (chartContainer) {
        this.width = chartContainer.clientWidth - 40;
      }
      this.cdr.detectChanges();
    });
  }

  closeModal(event: MouseEvent) {
    if (
      (event.target as HTMLElement).classList.contains('modal') ||
      (event.target as HTMLElement).classList.contains('close-button')
    ) {
      this.isModalVisible = false;
    }
  }

  protected readonly ScaleType = ScaleType;
}

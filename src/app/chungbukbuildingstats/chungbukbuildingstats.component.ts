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
  template: `
    <div class="box" *ngIf="isModalVisible">
      <div class="box-header">
        <h3>충청북도 노후 건축물 통계</h3>
        <div class="header-controls">
          <span class="close-button" (click)="closeModal($event)">&times;</span>
        </div>
      </div>
      <div class="box-body">
        <div class="summary-cards">
          <div class="summary-card">
            <h4>전체 건축물</h4>
            <p>{{ getTotalBuildings().toLocaleString() }}동</p>
          </div>
          <div class="summary-card">
            <h4>30년 이상 건축물</h4>
            <p>{{ getTotalOver30Years().toLocaleString() }}동</p>
          </div>
          <div class="summary-card">
            <h4>평균 노후화율</h4>
            <p>{{ getAverageOver30YearsPercent().toFixed(1) }}%</p>
          </div>
        </div>

        <table class="stats-table">
          <thead>
            <tr>
              <th>지역</th>
              <th>전체 건축물</th>
              <th>30년 이상</th>
              <th>노후화율</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let stat of buildingStats">
              <td>{{stat.region}}</td>
              <td>{{stat.totalBuildings.toLocaleString()}}동</td>
              <td>{{stat.over30Years.toLocaleString()}}동</td>
              <td>{{stat.over30YearsPercent.toFixed(1)}}%</td>
            </tr>
          </tbody>
        </table>

        <div class="chart-container">
          <ngx-charts-bar-vertical-2d
            [view]="[width, 400]"
            [scheme]="colorScheme"
            [results]="chartData"
            [gradient]="false"
            [xAxis]="true"
            [yAxis]="true"
            [legend]="true"
            [showXAxisLabel]="true"
            [showYAxisLabel]="true"
            xAxisLabel="지역"
            yAxisLabel="건물 수"
            [schemeType]="ScaleType.Ordinal"
            [animations]="false"
            [trimXAxisTicks]="false"
            [maxXAxisTickLength]="30">
          </ngx-charts-bar-vertical-2d>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .box {
        position: absolute;
        top: 6.5rem;
        left: 25rem;
        cursor: move;
        color: #f5f5f5;
        border-radius: 5px;
        padding: 15px 0;
        margin: auto;
        -webkit-user-select: none;
        user-select: none;
        background: rgba(18, 24, 39, 0.9);
        z-index: 999;
        transform: translate(0px, 0px);
    }

    .box-header {
        display: flex;
        justify-content: space-between;
        padding: 0 15px 15px;
        border-bottom: 1px solid #676767;
    }

    .box-header .close-button {
        color: white;
    }

    .box-body {
        padding: 15px 15px 0 15px;
    }

    .modal {
      display: none;
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 1000;
      color: black;
    }

    .modal.show {
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .modal-content {
      background-color: white;
      padding: 20px;
      border-radius: 8px;
      width: 90%;
      max-width: 1200px;
      max-height: 90vh;
      overflow-y: auto;
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .summary-cards {
      display: flex;
      gap: 20px;
      margin-bottom: 20px;
    }

    .summary-card {
      flex: 1;
      padding: 15px;
      background-color: #f8f9fa;
      border-radius: 8px;
      text-align: center;
    }

    .summary-card h4 {
      margin: 0 0 10px 0;
      color: #495057;
    }

    .summary-card p {
      margin: 0;
      font-size: 24px;
      font-weight: bold;
      color: #2b2d42;
    }

    .stats-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 20px;
    }

    .stats-table th,
    .stats-table td {
      border: 1px solid #ddd;
      padding: 12px;
      text-align: center;
    }

    .stats-table th {
      background-color: #f5f5f5;
      font-weight: bold;
    }

    .stats-table tr:nth-child(even) {
      background-color: #f8f9fa;
    }

    .chart-container {
      width: 100%;
      height: 400px;
      margin-top: 20px;
      overflow: hidden;
    }
  `]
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

    this.globalEvtSvc.menuEvt.subscribe((evt) => {
      if(evt == 'buildingStats' && this.isModalVisible) {
        this.isModalVisible = false;
      }
      else if(evt == 'buildingStats') {
        this.isModalVisible = true;
        this.showStatsModal();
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
        this.width = chartContainer.clientWidth;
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

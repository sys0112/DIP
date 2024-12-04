// flood-stats.component.ts
import { Component, ChangeDetectorRef } from '@angular/core';
import { Color, ScaleType } from '@swimlane/ngx-charts';
import { GlobalEvtService } from '../global-evt.service';

interface FloodStats {
  region: string;
  floodCount: number;          // 침수 피해 발생 건수
  floodArea: number;           // 침수 피해 범위 (m²)
  yearlyDamage: number;        // 연간 피해 건수
  rainwaterTunnel: number;     // 빗물터널 개수
  undergroundWaterway: number; // 지하방수로 개수
  manhole: number;             // 맨홀 개수
}

@Component({
  selector: 'app-flood-stats',
  template: `
    <div class="box" *ngIf="isModalVisible">
      <div class="box-header">
        <h3>충청북도 침수 통계</h3>
        <div class="header-controls">
          <span class="close-button" (click)="closeModal($event)">&times;</span>
        </div>
      </div>
      <div class="box-body">
        <div class="summary-cards">
          <div class="summary-card">
            <h4>총 침수 피해 건수</h4>
            <p>{{ getTotalFloodCount().toLocaleString() }}건</p>
          </div>
          <div class="summary-card">
            <h4>총 침수 면적</h4>
            <p>{{ getTotalFloodArea().toLocaleString() }}m²</p>
          </div>
          <div class="summary-card">
            <h4>총 방재시설</h4>
            <p>{{ getTotalFacilities().toLocaleString() }}개소</p>
          </div>
        </div>

        <table class="stats-table">
          <thead>
            <tr>
              <th>지역</th>
              <th>침수 건수</th>
              <th>침수 면적</th>
              <th>연간 피해</th>
              <th>빗물터널</th>
              <th>지하방수로</th>
              <th>맨홀</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let stat of floodStats">
              <td>{{stat.region}}</td>
              <td>{{stat.floodCount.toLocaleString()}}건</td>
              <td>{{stat.floodArea.toLocaleString()}}m²</td>
              <td>{{stat.yearlyDamage.toLocaleString()}}건</td>
              <td>{{stat.rainwaterTunnel}}개</td>
              <td>{{stat.undergroundWaterway}}개</td>
              <td>{{stat.manhole.toLocaleString()}}개</td>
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
            yAxisLabel="개수"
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
      width: 95%;
      max-width: 1400px;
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
export class FloodStats2Component {
  isModalVisible = false;

  floodStats: FloodStats[] = [
    {
      region: '청주시 상당구',
      floodCount: 156,
      floodArea: 25800,
      yearlyDamage: 42,
      rainwaterTunnel: 3,
      undergroundWaterway: 5,
      manhole: 3250
    },
    {
      region: '청주시 서원구',
      floodCount: 142,
      floodArea: 23400,
      yearlyDamage: 38,
      rainwaterTunnel: 2,
      undergroundWaterway: 4,
      manhole: 2980
    },
    {
      region: '청주시 흥덕구',
      floodCount: 168,
      floodArea: 27600,
      yearlyDamage: 45,
      rainwaterTunnel: 4,
      undergroundWaterway: 6,
      manhole: 3520
    },
    {
      region: '청주시 청원구',
      floodCount: 134,
      floodArea: 22100,
      yearlyDamage: 36,
      rainwaterTunnel: 2,
      undergroundWaterway: 4,
      manhole: 2840
    },
    {
      region: '충주시',
      floodCount: 245,
      floodArea: 40200,
      yearlyDamage: 65,
      rainwaterTunnel: 5,
      undergroundWaterway: 8,
      manhole: 4860
    },
    {
      region: '제천시',
      floodCount: 187,
      floodArea: 30800,
      yearlyDamage: 50,
      rainwaterTunnel: 3,
      undergroundWaterway: 6,
      manhole: 3720
    },
    {
      region: '보은군',
      floodCount: 89,
      floodArea: 14600,
      yearlyDamage: 24,
      rainwaterTunnel: 1,
      undergroundWaterway: 2,
      manhole: 1580
    },
    {
      region: '옥천군',
      floodCount: 94,
      floodArea: 15500,
      yearlyDamage: 25,
      rainwaterTunnel: 1,
      undergroundWaterway: 2,
      manhole: 1680
    },
    {
      region: '영동군',
      floodCount: 76,
      floodArea: 12500,
      yearlyDamage: 20,
      rainwaterTunnel: 1,
      undergroundWaterway: 2,
      manhole: 1420
    },
    {
      region: '증평군',
      floodCount: 45,
      floodArea: 7400,
      yearlyDamage: 12,
      rainwaterTunnel: 1,
      undergroundWaterway: 1,
      manhole: 980
    },
    {
      region: '진천군',
      floodCount: 112,
      floodArea: 18400,
      yearlyDamage: 30,
      rainwaterTunnel: 2,
      undergroundWaterway: 3,
      manhole: 2240
    },
    {
      region: '괴산군',
      floodCount: 78,
      floodArea: 12800,
      yearlyDamage: 21,
      rainwaterTunnel: 1,
      undergroundWaterway: 2,
      manhole: 1460
    },
    {
      region: '음성군',
      floodCount: 132,
      floodArea: 21700,
      yearlyDamage: 35,
      rainwaterTunnel: 2,
      undergroundWaterway: 4,
      manhole: 2680
    },
    {
      region: '단양군',
      floodCount: 67,
      floodArea: 11000,
      yearlyDamage: 18,
      rainwaterTunnel: 1,
      undergroundWaterway: 2,
      manhole: 1240
    }
  ];

  colorScheme: Color = {
    name: 'custom',
    selectable: true,
    group: ScaleType.Ordinal,
    domain: ['#5AA454', '#A10A28', '#C7B42C']
  };

  width: number = 800;
  private resizeTimeout: any;
  private modalOpenTimeout: any;

  constructor(
    private cdr: ChangeDetectorRef,
    public globalEvtSvc: GlobalEvtService
  ) {}

  ngOnInit(): void {
    window.addEventListener('resize', this.onResize.bind(this));
    this.globalEvtSvc.menuEvt.subscribe((evt) => {
      if(evt == 'floodStats' && this.isModalVisible) {
        this.isModalVisible = false;
      }
      else if(evt == 'floodStats') {
        this.isModalVisible = true;
        this.showStatsModal();
      }
    })
  }

  ngOnDestroy(): void {
    window.removeEventListener('resize', this.onResize.bind(this));

    if (this.resizeTimeout) {
      clearTimeout(this.resizeTimeout);
    }
    if (this.modalOpenTimeout) {
      clearTimeout(this.modalOpenTimeout);
    }
  }

  private onResize() {
    if (this.resizeTimeout) {
      clearTimeout(this.resizeTimeout);
    }

    this.resizeTimeout = setTimeout(() => {
      if (this.isModalVisible) {
        const chartContainer = document.querySelector('.chart-container');
        if (chartContainer) {
          this.width = chartContainer.clientWidth - 40;
          this.cdr.detectChanges();
        }
      }
    }, 250);
  }

  get chartData() {
    return [
      {
        name: '침수 발생',
        series: this.floodStats.map(item => ({
          name: item.region,
          value: item.floodCount
        }))
      },
      {
        name: '연간 피해',
        series: this.floodStats.map(item => ({
          name: item.region,
          value: item.yearlyDamage
        }))
      },
      {
        name: '방재시설',
        series: this.floodStats.map(item => ({
          name: item.region,
          value: item.rainwaterTunnel + item.undergroundWaterway
        }))
      }
    ];
  }

  getTotalFloodCount(): number {
    return this.floodStats.reduce((sum, stat) => sum + stat.floodCount, 0);
  }

  getTotalFloodArea(): number {
    return this.floodStats.reduce((sum, stat) => sum + stat.floodArea, 0);
  }

  getTotalFacilities(): number {
    return this.floodStats.reduce((sum, stat) =>
      sum + stat.rainwaterTunnel + stat.undergroundWaterway + stat.manhole, 0);
  }

  showStatsModal() {
    this.isModalVisible = true;
    if (this.modalOpenTimeout) {
      clearTimeout(this.modalOpenTimeout);
    }

    this.modalOpenTimeout = setTimeout(() => {
      const chartContainer = document.querySelector('.chart-container');
      if (chartContainer) {
        this.width = chartContainer.clientWidth - 40;
        this.cdr.detectChanges();
      }
    }, 100);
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

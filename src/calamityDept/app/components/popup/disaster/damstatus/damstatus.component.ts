import { Component, Input, Output, EventEmitter, Injectable, OnInit, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GlobalEvtService } from 'src/app/global-evt.service';
import { DamDataService, DamLevel } from '../services/dam-data.service';

export interface WaterLevelData {
  wlobscd: string;     // 관측소 코드
  ymdhm: string;      // 관측시간
  wl: string;                // 수위
  fw: string;               // 유량
  links: any[];
}

export interface WaterLevelResponse {
  content: WaterLevelData[];
  links: any[];
}

declare var Cesium: any;

@Component({
  selector: 'app-dam-status-popup',
  templateUrl: './damstatus.component.html',
  styleUrls: ['./damstatus.component.css']
})

export class PopUpDamStatusComponent implements OnInit, OnDestroy {
  @Input() viewer: any;
  @Input() showDamLevels = false;  // @Input 데코레이터 추가
  @Output() showDamLevelsChange = new EventEmitter<boolean>();

  damLevels: DamLevel[] = []

  isPanelCollapsed = false;
  selectedDam: DamLevel | null = null;
  private updateInterval: any;
  private damEntities: { [key: string]: { point: any; label: any } } = {};
  @Input()

  // Add new property for auto-refresh control
  autoRefreshEnabled = true;

  constructor(
    public globalEvtSvc: GlobalEvtService,
    private damDataService:  DamDataService
  ) {}

  isPopupVisible: boolean = false;

  ngOnInit() {
    this.globalEvtSvc.DeptNameEvt.subscribe((evt) => {
      this.isPopupVisible = (evt == 'calamityDept');
    })
    this.globalEvtSvc.menuEvt.subscribe((evt) => {
      if (evt == 'Dam' && this.isPopupVisible) {
        this.isPopupVisible = false;
      }
      else if (evt == 'Dam') {
        this.isPopupVisible = true;
      }
    })
    this.damDataService.damLevels$.subscribe((levels) => {
      this.damLevels = levels; // 데이터 수신
    });
    this.showDamLevels = true;
    this.autoRefreshEnabled = true;
    if (this.showDamLevels) {
      // this.showDams();
      // this.startWaterLevelUpdates();
    }
  }

  ngOnDestroy() {
    this.hideDams();
    this.stopWaterLevelUpdates();
  }

  togglePanel() {
    this.isPanelCollapsed = !this.isPanelCollapsed;
  }

  onDamLevelsChange() {
    this.showDamLevelsChange.emit(this.showDamLevels);
    this.hideDams();
    if (this.showDamLevels) {
      // this.showDams();
      // this.updateWaterLevels();
    }
  }

  onDamGroupClick(groupStatus : number) {
    console.log(groupStatus);
    this.damLevels.forEach(dam => {
      if (dam.orderCode !== groupStatus) {
        dam.showObj = false;
      } else {
        dam.showObj = true;
      }
    });
    console.log(this.damLevels);
  }

  getDamCountByStatus(status: string): number {
    return this.damLevels.filter(dam => dam.status === status).length;
  }

  // private showDams() {
  //   if (!this.viewer) return;

  //   this.damLevels.forEach(dam => {
  //     if (this.damEntities[dam.facilityName]) return;

  //     const pointEntity = this.viewer.entities.add({
  //       position: Cesium.Cartesian3.fromDegrees(dam.longitude, dam.latitude),
  //       point: {
  //         pixelSize: 10,
  //         color: Cesium.Color.BLUE,
  //         outlineColor: Cesium.Color.WHITE,
  //         outlineWidth: 2
  //       }
  //     });

  //     const labelEntity = this.viewer.entities.add({
  //       position: Cesium.Cartesian3.fromDegrees(dam.longitude, dam.latitude),
  //       label: {
  //         text: dam.facilityName,
  //         font: "15px Pretendard Bold",
  //         fillColor: Cesium.Color.WHITE,
  //         style: Cesium.LabelStyle.FILL_AND_OUTLINE,
  //         outlineWidth: 2,
  //         verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
  //         pixelOffset: new Cesium.Cartesian2(0, -10),
  //         backgroundColor: Cesium.Color.fromAlpha(Cesium.Color.BLACK, 0.5)
  //       }
  //     });

  //     this.damEntities[dam.facilityName] = {
  //       point: pointEntity,
  //       label: labelEntity
  //     };
  //   });
  // }

  private hideDams() {
    if (!this.viewer) return;

    Object.values(this.damEntities).forEach(entities => {
      if (entities.point && this.viewer.entities.contains(entities.point)) {
        this.viewer.entities.remove(entities.point);
      }
      if (entities.label && this.viewer.entities.contains(entities.label)) {
        this.viewer.entities.remove(entities.label);
      }
    });
    this.damEntities = {};
  }

  private stopWaterLevelUpdates() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
    }
  }

// updateWaterLevels 함수 수정
  // private updateWaterLevels() {
  //   this.damLevels.forEach(dam => {
  //     this.damDataService.getWaterLevel(dam.observationCode).subscribe({
  //       next: (response) => {
  //         if (response.content && response.content.length > 0) {
  //           const latestData = response.content[0];
  //           dam.currentLevel = 0;
  //           dam.stage = '정상';
  //           dam.status = '정상';

  //           if (latestData.wl !== ' ') {
  //             dam.currentLevel = parseFloat(latestData.wl);

  //             // 상태와 단계를 동시에 업데이트
  //             if (dam.currentLevel >= dam.warningLevels.serious) {
  //               dam.status = '위험';
  //               dam.stage = '위험';
  //               dam.orderCode = 8;
  //             } else if (dam.currentLevel >= dam.warningLevels.caution) {
  //               dam.status = '주의';
  //               dam.stage = '주의';
  //               dam.orderCode = 6;
  //             } else if (dam.currentLevel >= dam.warningLevels.attention) {
  //               dam.status = '관심';
  //               dam.stage = '관심';
  //               dam.orderCode = 4;
  //             } else {
  //               dam.status = '정상';
  //               dam.stage = '정상';
  //               dam.orderCode = 0;
  //             }
  //           }
  //           this.updateDamLabel(dam);
  //           this.updateDamPointColor(dam); // 지도상의 포인트 색상도 업데이트
  //           this.damLevels.sort((a, b) => b.orderCode - a.orderCode); // 상태 순서대로 정렬
  //           this.damLevels.sort((a, b) => b.currentLevel - a.currentLevel); // 수위 순서대로 정렬
  //         }
  //       },
  //       error: (error) => {
  //         console.error('Error fetching water level:', error);
  //       }
  //     });
  //   });
  //   this.damLevels.sort((a, b) => b.orderCode - a.orderCode);
  // }

// 지도상의 포인트 색상 업데이트 함수 추가
  private updateDamPointColor(dam: DamLevel) {
    const entity = this.damEntities[dam.facilityName];
    if (entity && entity.point) {
      let color;
      switch (dam.status) {
        case '위험':
          color = Cesium.Color.RED;
          break;
        case '주의':
          color = Cesium.Color.YELLOW;
          break;
        case '관심':
          color = Cesium.Color.GREEN;
          break;
        default:
          color = Cesium.Color.BLUE;
      }
      entity.point.point.color = color;
    }
  }


  private updateDamLabel(dam: DamLevel) {
    const entity = this.damEntities[dam.facilityName];
    if (entity && entity.label) {
      entity.label.label.text = `${dam.facilityName}\n수위: ${dam.currentLevel}m\n상태: ${dam.status}`;
    }
  }

  // Add new method to handle auto-refresh toggle
  onAutoRefreshChange() {
    if (this.autoRefreshEnabled) {
      // this.startWaterLevelUpdates();
    } else {
      this.stopWaterLevelUpdates();
    }
  }

  // Update startWaterLevelUpdates to check auto-refresh status
  // private startWaterLevelUpdates() {
  //   this.updateWaterLevels();
  //   if (this.updateInterval) {
  //     clearInterval(this.updateInterval);
  //   }
  //   this.updateInterval = setInterval(() => {
  //     this.updateWaterLevels();
  //   }, 60 * 1000); // 10분마다 업데이트
  // }
}
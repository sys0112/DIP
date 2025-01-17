import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { WaterLevelService } from '../main/left-menu/map-style/map-style.component';
// dam-info.component.ts
interface DamLevel {
  facilityName: string;      // 관측소명
  observationCode: string;   // 관측소 코드
  stage: string;            // 단계
  currentLevel: number;     // 현재 수위
  warningLevels: {
    attention: number;      // 관심
    caution: number;       // 주의
    serious: number;       // 심각
  };
  latitude: number;
  longitude: number;
  status?: string;
  orderCode?: number; // 상태 순서
  groupName?: string; // 지역 이름
  riverSystem?: string; // 수계 이름
  showObj?: boolean; // 표시 여부
}
declare var Cesium: any;

@Component({
  selector: 'app-dam-info',
  templateUrl: './dem-info.component.html',
  styleUrls: ['./dem-info.component.css'],
  providers: [WaterLevelService]  // 서비스 제공자 추가
})

export class DamInfoComponent implements OnInit, OnDestroy {
  @Input() damLevels: DamLevel[] = [];
  @Input() viewer: any;
  @Input() showDamLevels = false;  // @Input 데코레이터 추가
  @Output() showDamLevelsChange = new EventEmitter<boolean>();

  isPanelCollapsed = false;
  selectedDam: DamLevel | null = null;
  private updateInterval: any;
  private damEntities: { [key: string]: { point: any; label: any } } = {};
  @Input()
  hidden: any = true;

  damGroups = [
    { area: "괴산군" },
    { area: "단양군" },
    { area: "보은군" },
    { area: "영동군" },
    { area: "옥천군" },
    { area: "음성군" },
    { area: "제천시" },
    { area: "증평군" },
    { area: "진안군" },
    { area: "진천군" },
    { area: "청주시" },
    { area: "충주시" }
  ];
  damGr = [
    { facilityName: "청주시(대청댐)" },
    { facilityName: "진안군(용담댐)" },
    { facilityName: "충주시(충주댐)" },
    { facilityName: "괴산군(괴산댐)" },
  ];

  riverSystemGroups = [
    { area: "한강", riverCode: "H" },
    { area: "금강", riverCode: "K" }
  ];



  // Add new property for auto-refresh control
  autoRefreshEnabled = true;
  selectedGroup: string = '';
  constructor(private waterLevelService: WaterLevelService) {}

  ngOnInit() {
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

  onRiverSystemGroupChange() {
    console.log("sel2 : " + this.selectedGroup);
    this.damLevels.forEach(dam => {
      if (dam.riverSystem === this.selectedGroup) {
        dam.showObj = true;
      } else {
        dam.showObj = false;
      }
    });
  }

  onDamLevelsChange() {
    this.showDamLevelsChange.emit(this.showDamLevels);
    this.hideDams();
    if (this.showDamLevels) {
      // this.showDams();
      // this.updateWaterLevels();
    }
  }

  onGroupChange() {
    this.damLevels.forEach(dam => {
      if (dam.groupName === this.selectedGroup) {
        dam.showObj = true;
      } else {
        dam.showObj = false;
      }
    });
  }

  onGroupDamChange() {
    this.damLevels.forEach(dam => {
      if (this.selectedGroup === "진안군(용담댐)") {
        // 진안군(용담댐)을 선택한 경우: 진안군, 옥천군, 영동군 포함 항목 표시
        dam.showObj =
          dam.facilityName.includes("진안군") ||
          dam.facilityName.includes("옥천군") ||
          dam.facilityName.includes("영동군");
      } else if (this.selectedGroup === "청주시(대청댐)") {
        // 청주시(대청댐)을 선택한 경우: 증평군, 진천군, 음성군, 청주시 포함 항목 표시
        dam.showObj =
          dam.facilityName.includes("증평군") ||
          dam.facilityName.includes("진천군") ||
          dam.facilityName.includes("음성군") ||
          dam.facilityName.includes("청주시");
      } else if (this.selectedGroup && dam.facilityName.includes(this.selectedGroup.split("(")[0])) {
        // 기본 필터링: 선택된 지역명(괄호 앞 부분)과 일치하는 항목 표시
        dam.showObj = true;
      } else {
        // 조건에 맞지 않는 항목은 숨김
        dam.showObj = false;
      }
    });
  }



  onDamGroupClick(groupStatus : number) {
    this.damLevels.forEach(dam => {
      if (dam.orderCode !== groupStatus) {
        dam.showObj = false;
      } else {
        dam.showObj = true;
      }
    });
  }

  onDamClick(dam: DamLevel) {
    this.selectedDam = dam;
    if (!this.viewer) return;

    this.viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(
        dam.longitude,
        dam.latitude,
        10000
      ),
      duration: 2
    });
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
  //         showBackground: true, // 배경 표시 설정 추가
  //         backgroundColor: Cesium.Color.fromAlpha(Cesium.Color.BLACK, 0.5),
  //         backgroundPadding: new Cesium.Cartesian2(7, 5) // 배경 패딩 추가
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
  //     this.waterLevelService.getWaterLevel(dam.observationCode).subscribe({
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
  //           this.damLevels.sort((a, b) => b.currentLevel - a.currentLevel); // 수위 순서대로 정렬
  //           // this.damLevels.sort((a, b) => b.orderCode - a.orderCode); // 상태 순서대로 정렬
  //         }
  //       },
  //       error: (error) => {
  //         console.error('Error fetching water level:', error);
  //       }
  //     });
  //   });
  //   // this.damLevels.sort((a, b) => b.orderCode - a.orderCode);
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

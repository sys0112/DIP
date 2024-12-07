import { Component, Input, Output, EventEmitter, Injectable, OnInit, OnDestroy } from '@angular/core';
import { GlobalEvtService } from 'src/app/global-evt.service';
import { DamDataService, DamLevel} from '../services/dam-data.service';

export interface WaterLevelData {
  wlobscd: string;    // 관측소 코드
  ymdhm: string;      // 관측시간
  wl: string;         // 수위
  fw: string;         // 유량
  links: any[];
}

export interface WaterLevelResponse {
  content: WaterLevelData[];
  links: any[];
}

declare var Cesium: any;

@Component({
  selector: 'app-dam-info-popup',
  templateUrl: './daminfo.component.html',
  styleUrls: ['./daminfo.component.css'],
})

export class PopUpDamInfoComponent implements OnInit, OnDestroy {
  @Input() viewer: any;
  @Input() showDamLevels = false;  // @Input 데코레이터 추가
  @Output() showDamLevelsChange = new EventEmitter<boolean>();

  damLevels: DamLevel[] = [];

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

  selectedGroup: string = '';
  selectedGroupDam: string = '';
  selectedGroupRiver: string = '';
  isPanelCollapsed = false;
  selectedDam: DamLevel | null = null;
  private updateInterval: any;
  private damEntities: { [key: string]: { point: any; label: any } } = {};
  @Input()

  // Add new property for auto-refresh control
  autoRefreshEnabled = true;

  constructor(
    public globalEvtSvc: GlobalEvtService,
    private damDataService: DamDataService
  ) { }

  isPopupVisible: boolean = false;

  ngOnInit() {
    this.globalEvtSvc.DeptNameEvt.subscribe((evt) => {
      this.isPopupVisible = (evt == 'calamityDept');
    })
    this.damDataService.damLevels$.subscribe((levels) => {
      this.damLevels = levels; // 데이터 수신
    });
    this.showDamLevels = true;
    this.autoRefreshEnabled = true;
    if (this.showDamLevels) {
      this.showDams();
    }
  }

  ngOnDestroy() {
    this.hideDams();
    this.stopWaterLevelUpdates();
  }

  showStatsPopup() {
    this.isPopupVisible = !this.isPopupVisible;
  }

  togglePanel() {
    this.isPanelCollapsed = !this.isPanelCollapsed;
  }

  onDamLevelsChange() {
    this.showDamLevelsChange.emit(this.showDamLevels);
    this.hideDams();
    if (this.showDamLevels) {
      this.showDams();
    }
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

  private showDams() {
    if (!this.viewer) return;

    this.damLevels.forEach(dam => {
      if (this.damEntities[dam.facilityName]) return;

      const pointEntity = this.viewer.entities.add({
        position: Cesium.Cartesian3.fromDegrees(dam.longitude, dam.latitude),
        point: {
          pixelSize: 10,
          color: Cesium.Color.BLUE,
          outlineColor: Cesium.Color.WHITE,
          outlineWidth: 2
        }
      });

      const labelEntity = this.viewer.entities.add({
        position: Cesium.Cartesian3.fromDegrees(dam.longitude, dam.latitude),
        label: {
          text: dam.facilityName,
          font: "15px Pretendard Bold",
          fillColor: Cesium.Color.WHITE,
          style: Cesium.LabelStyle.FILL_AND_OUTLINE,
          outlineWidth: 2,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          pixelOffset: new Cesium.Cartesian2(0, -10),
          backgroundColor: Cesium.Color.fromAlpha(Cesium.Color.BLACK, 0.5)
        }
      });

      this.damEntities[dam.facilityName] = {
        point: pointEntity,
        label: labelEntity
      };
    });
  }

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

  onGroupChange() {
    this.damLevels.forEach(dam => {
      if (dam.groupName === this.selectedGroup) {
        dam.showObj = true;
      } else if(this.selectedGroup === ''){
        dam.showObj = true;
      } else {
        dam.showObj = false;
      }
    });
  }

  onRiverSystemGroupChange() {
    // console.log("sel : " + this.selectedGroup);
    this.damLevels.forEach(dam => {
      if (dam.riverSystem === this.selectedGroupRiver) {
        dam.showObj = true;
      } else {
        dam.showObj = false;
      }
    });    
  }

  onGroupDamChange() {
    this.damLevels.forEach(dam => {
      if (this.selectedGroupDam === "진안군(용담댐)") {
        // 진안군(용담댐)을 선택한 경우: 진안군, 옥천군, 영동군 포함 항목 표시
        dam.showObj = 
          dam.facilityName.includes("진안군") ||
          dam.facilityName.includes("옥천군") ||
          dam.facilityName.includes("영동군");
      } else if (this.selectedGroupDam === "청주시(대청댐)") {
        // 청주시(대청댐)을 선택한 경우: 증평군, 진천군, 음성군, 청주시 포함 항목 표시
        dam.showObj = 
          dam.facilityName.includes("증평군") ||
          dam.facilityName.includes("진천군") ||
          dam.facilityName.includes("음성군") ||
          dam.facilityName.includes("청주시");
      } else if (this.selectedGroupDam && dam.facilityName.includes(this.selectedGroupDam.split("(")[0])) {
        // 기본 필터링: 선택된 지역명(괄호 앞 부분)과 일치하는 항목 표시
        dam.showObj = true;
      } else {
        // 조건에 맞지 않는 항목은 숨김
        dam.showObj = false;
      }
    });
  }

  closeModal(event: MouseEvent) {
    if (
      (event.target as HTMLElement).classList.contains('close-button')
    ) {
      this.isPopupVisible = false;
    }
  }
}

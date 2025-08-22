import { Component, Input, Output, EventEmitter, Injectable, OnInit, OnDestroy } from '@angular/core';
import { GlobalEvtService } from 'src/app/global-evt.service';
import { DamDataService, DamLevel} from '../services/dam-data.service';
import { WaterLevelService } from '../../../../main/left-menu/map-style/map-style.component';
import { ThisReceiver } from '@angular/compiler';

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
  damLevelsPrev: DamLevel[] = [];
  // damLevelsNext: DamLevel[] = [];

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
    { area: "충주시" },
    { area: "세종시" },
  ];
  damGr = [
    { facilityName: "청주시(대청댐)" },
    { facilityName: "진안군(용담댐)" },
    { facilityName: "충주시(충주댐)" },
    { facilityName: "괴산군(괴산댐)" }
  ];

  riverSystemGroups = [
    { area: "한강", riverCode: "H" },
    { area: "금강", riverCode: "K" }
  ];

  selectedGroup: string = '';
  selectedGroupDam: string = '';
  selectedGroupRiver: string = '';
  isPanelCollapsed = false;
  isDamSelected: boolean = false;
  tempString: string = '';
  // isFirst = true;

  tableHeaders: string[] = [
    '관측소명',
    '단계',
    '수위',
    '관심',
    '주의',
    '심각',
  ];


  selectedDam: DamLevel | null = null;
  private updateInterval: any;
  private damEntities: { [key: string]: { point: any; label: any } } = {};
  @Input()

  // Add new property for auto-refresh control
  autoRefreshEnabled = true;

  constructor(
    public globalEvtSvc: GlobalEvtService,
    public damDataService: DamDataService,
    private waterLevelService: WaterLevelService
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
    this.startWaterLevelUpdates();
    setTimeout(() => {
      this.showDams();
    },2000)
  }

  filterByDamCode(code: string): void {
    if (code === 'D') {
      this.isDamSelected = true;
      this.tableHeaders = [
        '관측소명',
        '단계',
        '현재수위',
        '계획홍수위',
        '유입량',
        '방유량',
      ];
    } else {
      this.isDamSelected = false;
      this.tableHeaders = [
        '관측소명',
        '단계',
        '수위',
        '관심',
        '주의',
        '심각',
      ];
    }

    // 댐 데이터 필터링
    this.damLevels.forEach(dam => {
      dam.showObj = code === '' || dam.damCode === code;
    });

    this.showDams(); // Add this line
  }

    // Select a specific dam
    selectDam(dam: any) {
    this.selectedDam = dam;
    this.isDamSelected = true;
    this.filterByDamCode('D');  // Call the filter method to show dam-related data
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


  closeModal(event: MouseEvent) {
    if (
      (event.target as HTMLElement).classList.contains('close-button')
    ) {
      this.isPopupVisible = false;
      this.hideDams();
    }
  }
  private startWaterLevelUpdates() {
    this.updateWaterLevels();

    // 10분마다 업데이트
    this.updateInterval = setInterval(() => {
      this.updateWaterLevels();

    }, 10 * 60 * 1000);
    // }, 1 * 3 * 1000);

    // 10분마다 업데이트
    // this.updateInterval = setInterval(() => {
    //   this.updateOnlyDamLevels();
      
    // }, 1 * 3 * 1000);    
  }


  private updateDamLabel(dam: DamLevel) {
    const entity = this.damEntities[dam.facilityName];
    if (entity && entity.label) {
      entity.label.label.text = `${dam.facilityName}\n수위: ${dam.currentLevel}m\n상태: ${dam.status}`;
    }
  }


  private getWaterLevelStatus(level: number): string {
    // @todo 실제 임계값을 참고하여 수정 필요
    // if (level > 8) return '위험';
    // if (level > 6) return '주의';
    // if (level > 4) return '관심';
    //
    return '정상';
  }

  // private updateOnlyDamLevels() {
  //   // this.damLevels =  JSON.parse(sessionStorage.getItem("damInfo"));
  //   this.damLevels.forEach(dam => {
  //     // console.log("0000001");
  //     if( dam.damCode == 'D') {
        
  //       this.damDataService.getDamLevel(dam.observationCode).subscribe({
  //         next: (damResponse) => {
  //           if (damResponse.content && damResponse.content.length > 0) {
  //             const fallbackData = damResponse.content[0];
  //             if (fallbackData.swl !== ' ') {
  //               dam.currentLevel = parseFloat(fallbackData.swl);
  //               dam.inf = parseFloat(fallbackData.inf);
  //               dam.tototf = parseFloat(fallbackData.tototf);
  //               dam.orderCode = dam.currentLevel;
  //             }
  //           }
  //         },
  //         error: (error) => {
  //           console.error('Error fetching fallback water level:', error);
  //         }
        
  //       });
  //     }
  //   });
  // }
  


  private updateCheckWaterLevels(code, waterLevel) {
    for (const dam of this.damLevelsPrev) {
      if (dam.observationCode === code) {
        // console.log(`000003 : ${dam.observationCode} p:${dam.currentLevel} n:${waterLevel}`);
        if (dam.currentLevel < waterLevel) {
          return 'D';
        }
        if (dam.currentLevel > waterLevel) {
          return 'U';
        }
      }
    }
    return 'N'; // 조건에 맞는 dam이 없을 경우
  }

  private updateCheckInf(code, Daminf) {
    for (const dam of this.damLevelsPrev) {
      if (dam.observationCode === code) {
        // console.log(`000003 : ${dam.observationCode} p:${dam.currentLevel} n:${waterLevel}`);
        if (dam.inf < Daminf) {
          return 'D';
        }
        if (dam.inf > Daminf) {
          return 'U';
        }
      }
    }
    return 'N'; // 조건에 맞는 dam이 없을 경우
  }

  private updateCheckTototf(code, Damtototf) {
    for (const dam of this.damLevelsPrev) {
      if (dam.observationCode === code) {
        // console.log(`000003 : ${dam.observationCode} p:${dam.currentLevel} n:${waterLevel}`);
        if (dam.tototf < Damtototf) {
          return 'D';
        }
        if (dam.tototf > Damtototf) {
          return 'U';
        }
      }
    }
    return 'N'; // 조건에 맞는 dam이 없을 경우
  }

  private updateCheckSfw(code, Damsfw) {
    for (const dam of this.damLevelsPrev) {
      if (dam.observationCode === code) {
        // console.log(`000003 : ${dam.observationCode} p:${dam.currentLevel} n:${waterLevel}`);
        if (dam.sfw < Damsfw) {
          return 'D';
        }
        if (dam.sfw > Damsfw) {
          return 'U';
        }
      }
    }
    return 'N'; // 조건에 맞는 dam이 없을 경우
  }



  private setDistributeArrayBasedOnTime() 
  {
    const now = new Date();
    const minutes = now.getMinutes();
    // 10분 단위 인덱스 계산 (0부터 5까지)
    const index = Math.floor(minutes / 10);
    // 해당 인덱스에 복사
    sessionStorage.setItem("damPrev" + index , JSON.stringify(this.damLevels));
//    result[index] = a[index];
  // 테스트
  }

  private getDistributeArrayBasedOnTime() 
  {
    const now = new Date();
    const minutes = now.getMinutes();
    // 10분 단위 인덱스 계산 (0부터 5까지)
    let index = Math.floor(minutes / 10);
    let beforeIndex = 0;
    if ( index == 0 ) {
      beforeIndex = 5;
    } else {
      beforeIndex = index - 1;
    } 
    // 해당 인덱스에 복사
    const data = sessionStorage.getItem("damPrev" + beforeIndex);
    console.log(`get time index : ${beforeIndex}`); 
    // 데이터를 복원하여 리턴
    return data ? JSON.parse(data) : null;
//    result[index] = a[index];
  // 테스트
  }

  // private updateWaterLevels() {
  //   this.damLevels.forEach(dam => {
  //     this.damDataService.getWaterLevel(dam.observationCode).subscribe({
  //       next: (response) => {
  //         if (response.content && response.content.length > 0) {
  //           const latestData = response.content[0];
  //           dam.currentLevel = 0;
  //           dam.status = this.getWaterLevelStatus(0);
  //           if (latestData.wl !== ' ') {
  //             dam.currentLevel = parseFloat(latestData.wl);
  //             if ( this.damLevelsPrev instanceof Array && this.damLevelsPrev.length === 0) {
  //               // this.damLevelsPrev = this.damLevels;
  //               this.damLevelsPrev = Array.from(this.damLevels);
  //               console.log("000001 : intial damLevelPrev ----=-=-=-=-=- ");
  //             } else {
  //             }
  //             dam.diffOld = this.updateCheckWaterLevels(dam.observationCode, dam.currentLevel);
  //             // console.log("000005 : " + dam.observationCode + " " + dam.diffOld);
  //             dam.status = this.getWaterLevelStatus(parseFloat(latestData.wl));

  //             dam.orderCode = dam.currentLevel;
  //           } else {
  //             // `wl` 값이 공백일 경우 `getDamLevel` 호출
  //             this.damDataService.getDamLevel(dam.observationCode).subscribe({
  //               next: (damResponse) => {
  //                 if (damResponse.content && damResponse.content.length > 0) {
  //                   const fallbackData = damResponse.content[0];
  //                   if (fallbackData.swl !== ' ') {
  //                     dam.currentLevel = parseFloat(fallbackData.swl);
  //                     dam.inf = parseFloat(fallbackData.inf);
  //                     dam.tototf = parseFloat(fallbackData.tototf);
  //                     dam.orderCode = dam.currentLevel;
  //                   }
  //                 }
  //               },
  //               error: (error) => {
  //                 console.error('Error fetching fallback water level:', error);
  //               }
  //             });
  //           }
  //           this.updateDamLabel(dam);
  //         }
  //       },
  //       error: (error) => {
  //         console.error('Error fetching water level:', error);
  //       }
  //     });
  //     this.damLevels.sort((a, b) => a.currentLevel - b.currentLevel);
  //     // console.log(this.damLevels);
    
  //     // if (this.damLevelsPrev instanceof Array && this.damLevelsPrev.length === 0) {
  //     //   if (this.damLevelsNext instanceof Array && this.damLevelsNext.length === 0) {
  //     //     this.damLevelsNext = this.damLevels;
  //     //   }
  //     //   this.damLevelsPrev = this.damLevelsNext;
  //     // } else {
  //     //   this.damLevelsNext = this.damLevels;
  //     // }
  //     // if( this.isFirst ) {
  //     // sessionStorage.setItem("damPrev", JSON.stringify(this.damLevels));
  //     // // 객체를 JSON 문자열로 변환하여 sessionStorage에 저장
  //     //   this.isFirst = false;
  //     // }


  //     // sessionStorage에서 가져온 JSON 문자열을 다시 객체로 변환
  //     // const retrievedObject = JSON.parse(sessionStorage.getItem("myObject"));

  //   });
  //   this.setDistributeArrayBasedOnTime();
  //   this.damLevelsPrev = this.getDistributeArrayBasedOnTime();
  // }

  private updateWaterLevels() {
    this.damLevels.forEach(dam => {
      this.damDataService.getWaterLevel(dam.observationCode).subscribe({
        next: (response) => {
          if (response.content && response.content.length > 0) {
            const latestData = response.content[0];
            dam.currentLevel = 0;
            dam.status = this.getWaterLevelStatus(0);
  
            if (latestData.wl !== ' ') {
              dam.currentLevel = parseFloat(latestData.wl);
  
              if (this.damLevelsPrev instanceof Array && this.damLevelsPrev.length === 0) {
                this.damLevelsPrev = Array.from(this.damLevels);
                console.log("000001: Initial damLevelsPrev ----=-=-=-=-=- ");
              }
  
              dam.diffOld = this.updateCheckWaterLevels(dam.observationCode, dam.currentLevel);
              dam.status = this.getWaterLevelStatus(parseFloat(latestData.wl));
              dam.orderCode = dam.currentLevel;
  
            } else {
              // `wl` 값이 공백일 경우 `getDamLevel` 호출
              this.damDataService.getDamLevel(dam.observationCode).subscribe({
                next: (damResponse) => {
                  if (damResponse.content && damResponse.content.length > 0) {
                    const fallbackData = damResponse.content[0];
                    if (fallbackData.swl !== ' ') {
                      dam.currentLevel = parseFloat(fallbackData.swl);
                      dam.inf = parseFloat(fallbackData.inf);
                      dam.tototf = parseFloat(fallbackData.tototf);
                      dam.sfw = parseFloat(fallbackData.sfw);
                      dam.orderCode = dam.currentLevel;
  
                      // Initialize damLevelsPrev and compute diffOld for fallback case
                      if (this.damLevelsPrev instanceof Array && this.damLevelsPrev.length === 0) {
                        this.damLevelsPrev = Array.from(this.damLevels);
                        console.log("000002: Initial damLevelsPrev in fallback ----=-=-=-=-=- ");
                      }
  
                      dam.diffOld = this.updateCheckWaterLevels(dam.observationCode, dam.currentLevel);
                      dam.diffOldInf = this.updateCheckInf(dam.observationCode, dam.inf);
                      dam.diffOldTotof = this.updateCheckTototf(dam.observationCode, dam.tototf);
                      dam.diffOldSfw = this.updateCheckSfw(dam.observationCode, dam.sfw);
                    }
                  }
                },
                error: (error) => {
                  console.error('Error fetching fallback water level:', error);
                }
              });
            }
  
            // this.updateDamLabel(dam);
          }
        },
        error: (error) => {
          console.error('Error fetching water level:', error);
        }
      });
    });
  
    this.setDistributeArrayBasedOnTime();
    this.damLevelsPrev = this.getDistributeArrayBasedOnTime();
  }
  

  showDams() {
    if (!this.viewer) return;

    // First, hide all existing dams
    this.hideDams();

    // Filter dams based on selected criteria
    const visibleDams = this.damLevels.filter(dam => {
      if (this.selectedGroupDam) {
        if (this.selectedGroupDam === "진안군(용담댐)") {
          return dam.facilityName.includes("진안군") ||
            dam.facilityName.includes("옥천군") ||
            dam.facilityName.includes("영동군");
        } else if (this.selectedGroupDam === "청주시(대청댐)") {
          return dam.facilityName.includes("증평군") ||
            dam.facilityName.includes("진천군") ||
            dam.facilityName.includes("음성군") ||
            dam.facilityName.includes("청주시");
        } else {
          return dam.facilityName.includes(this.selectedGroupDam.split("(")[0]);
        }
      }

      if (this.selectedGroupRiver) {
        // 전체를 선택했을 때는 모든 댐을 보여줌
        if (this.selectedGroupRiver === 'ALL') {
          return true;
        }
        return dam.riverSystem === this.selectedGroupRiver;
      }

      if (this.selectedGroup) {
        return dam.groupName === this.selectedGroup;
      }

      return true; // Show all dams if no filter is selected
    });

    // Show only the filtered dams
    visibleDams.forEach(dam => {
      if (this.damEntities[dam.facilityName]) return;

      let labelText = `${dam.facilityName}\n수위: ${dam.currentLevel}m\n상태: ${dam.status}`;
      if (dam.dams === 'D') {
        labelText = `대권역: 한강\n중권역: ${dam.groupName}\n표준유역: ${dam.groupName}\n현재수위: ${dam.currentLevel}\n계획홍수위: ${dam.sfw}\n유입량: ${dam.inf}\n방류량: ${dam.tototf}`;
      }
      else if (dam.dams ==='E') {
        labelText = `${dam.facilityName}\n상태: ${dam.status}`
      }

      const pointEntity = this.viewer.entities.add({
        position: Cesium.Cartesian3.fromDegrees(dam.longitude, dam.latitude),
        point: {
          pixelSize: 10,
          color: this.getDamStatusColor(dam.status),
          outlineColor: Cesium.Color.WHITE,
          outlineWidth: 2
        }
      });

      const labelEntity = this.viewer.entities.add({
        position: Cesium.Cartesian3.fromDegrees(dam.longitude, dam.latitude),
        label: {
          text: labelText,
          font: "15px Pretendard Bold",
          fillColor: Cesium.Color.WHITE,
          style: Cesium.LabelStyle.FILL_AND_OUTLINE,
          outlineWidth: 2,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          pixelOffset: new Cesium.Cartesian2(0, -10),
          showBackground: true, // 배경 표시 설정 추가
          backgroundColor: Cesium.Color.fromAlpha(Cesium.Color.BLACK, 0.5),
          backgroundPadding: new Cesium.Cartesian2(7, 5) // 배경 패딩 추가
        }
      });

      this.damEntities[dam.facilityName] = {
        point: pointEntity,
        label: labelEntity
      };
    });
  }

  // Add new helper method to get color based on dam status
  private getDamStatusColor(status: string): any {
    switch (status) {
      case '위험':
        return Cesium.Color.RED;
      case '주의':
        return Cesium.Color.YELLOW;
      case '관심':
        return Cesium.Color.ORANGE;
      default:
        return Cesium.Color.BLUE;
    }
  }

  onEntity() {
    this.isDamSelected = false;
  
    this.damLevels.forEach(dam => {
      dam.showObj = this.selectedGroup === '' || dam.groupName === this.selectedGroup;
    });
  
    this.selectedGroupRiver = "";
    this.selectedGroupDam = "";
    this.showDams(); // Ensure this line is called
  }
  
  

  // Update the filter methods to call showDams()
  onGroupChange() {
    this.isDamSelected = false;

    this.damLevels.forEach(dam => {
      if (dam.groupName === this.selectedGroup) {
        dam.showObj = true;
      } else if(this.selectedGroup === ''){
        dam.showObj = true;
      } else {
        dam.showObj = false;
      }
      this.selectedGroupRiver = "";
      this.selectedGroupDam = "";

    });
    this.showDams(); // Add this line
  }

  getArrowCodeCharacter(upAndDown)
  {
    if (upAndDown == 'U') return '↑'
    if (upAndDown == 'D') return '↓'
    return '';
  }

  onRiverSystemGroupChange() {
    this.isDamSelected = false;

    this.damLevels.forEach(dam => {
      if (this.selectedGroupRiver === '' || this.selectedGroupRiver === 'ALL') {  // 전체가 선택된 경우
        dam.showObj = true;
      } else if (dam.riverSystem === this.selectedGroupRiver) {
        dam.showObj = true;
      } else {
        dam.showObj = false;
      }
    });

    this.selectedGroup = "";
    this.selectedGroupDam = "";

    this.showDams();
  }

  // onGroupDamChange() {
  //   this.damLevels.forEach(dam => {
  //     if (this.selectedGroupDam === "진안군(용담댐)") {
  //       dam.showObj =
  //         dam.facilityName.includes("진안군") ||
  //         dam.facilityName.includes("옥천군") ||
  //         dam.facilityName.includes("영동군");
  //     } else if (this.selectedGroupDam === "청주시(대청댐)") {
  //       dam.showObj =
  //         dam.facilityName.includes("증평군") ||
  //         dam.facilityName.includes("진천군") ||
  //         dam.facilityName.includes("음성군") ||
  //         dam.facilityName.includes("청주시");
  //     } else if (this.selectedGroupDam && dam.facilityName.includes(this.selectedGroupDam.split("(")[0])) {
  //       dam.showObj = true;
  //     } else {
  //       dam.showObj = false;
  //     }

  //     this.selectedGroup = "";
  //     this.selectedGroupRiver = "";
  //   });
  //   this.showDams(); // Add this line
  // }
//   [ngClass]="{
//   'normal': dam.status === '정상',
//   'attention': dam.status === '관심',
//   'warning': dam.status === '주의',
//   'danger': dam.status === '위험'
// }"
  getStatusClass(dam: DamLevel) {
    if (dam.status === '위험') {
      console.log('위험');
    }

    return {
      'normal': dam.status === '정상',
      'attention': dam.status === '관심',
      'warning': dam.status === '주의',
      'danger': dam.status === '위험'
    };
  }
  formatDateTime(dateTime: string): string {
    if (!dateTime) return '';

    const year = dateTime.substring(0, 4);
    const month = dateTime.substring(4, 6);
    const day = dateTime.substring(6, 8);
    const hour = dateTime.substring(8, 10);
    const minute = dateTime.substring(10, 12);

    return `${year}-${month}-${day}-${hour}:${minute} 갱신`;
  }

}

import { Component, OnInit, HostListener, Input, OnDestroy } from '@angular/core';
import { NotificationService } from '../notification-modal/notification.service';
import { analyzeFlood, GlobalEvtService } from '../global-evt.service';
interface RainfallData {
  time: string;
  displayTime: string;
  amount: number;
  status: string;
  color: string;
}

interface LocationData {
  facilityName: string;
  latitude: number;
  longitude: number;
  rainfall: number;
}

declare const Cesium: any;

@Component({
  selector: 'app-rainfall-forecast',
  templateUrl: './rainfall-forecast.component.html',
  styleUrls: ['./rainfall-forecast.component.css']
})
export class RainfallForecastComponent implements OnInit, OnDestroy {
  @Input() viewer: any;
  rainfallData: RainfallData[] = [];
  isPopupVisible: boolean = false;
  private isKeyPressed: { [key: string]: boolean } = {};
  showAlert: boolean = false;
  private rainfallEntities: { [key: string]: { point: any; label: any } } = {};

  // 지역별 위치 데이터
  private locationData: LocationData[] = [
    { facilityName: "충주시", latitude: 36.98818056, longitude: 127.9281444, rainfall: 5 },
    { facilityName: "제천시", latitude: 37.12976944, longitude: 128.1931528, rainfall: 8 },
    { facilityName: "보은군", latitude: 36.48653333, longitude: 127.7316083, rainfall: 12 },
    { facilityName: "옥천군", latitude: 36.30355, longitude: 127.5736333, rainfall: 15 },
    { facilityName: "영동군", latitude: 36.17205833, longitude: 127.7856111, rainfall: 10 },
    { facilityName: "증평군", latitude: 36.78218056, longitude: 127.5832889, rainfall: 7 },
    { facilityName: "괴산군", latitude: 36.81243056, longitude: 127.7888306, rainfall: 9 },
    { facilityName: "음성군", latitude: 36.93740556, longitude: 127.6926222, rainfall: 11 },
    { facilityName: "단양군", latitude: 36.98178056, longitude: 128.3678417, rainfall: 6 }
  ];
  constructor(private notificationService: NotificationService, public globalEvtSvc: GlobalEvtService) {
  }

  ngOnInit() {
    this.globalEvtSvc.DeptNameEvt.subscribe((evt) => {
      this.isPopupVisible = (evt == 'waterDept');
      if (this.isPopupVisible) {
        this.showRainfallPOIs();
      } else {
        this.hideRainfallPOIs();
      }
    });
    this.updateRainfallData();
    setInterval(() => this.checkRainfallDurationValue(), 3000);
  }

  ngOnDestroy() {
    this.hideRainfallPOIs();
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent) {
    this.isKeyPressed[event.key.toLowerCase()] = true;

    if (this.isKeyPressed['c'] && this.isKeyPressed['z']) {
      this.setDemoValues();
    }
  }

  @HostListener('window:keyup', ['$event'])
  handleKeyUp(event: KeyboardEvent) {
    this.isKeyPressed[event.key.toLowerCase()] = false;
  }

  private checkRainfallDurationValue() {
    if( analyzeFlood.rainDuration !== 0 && analyzeFlood.rainFall !== 0 ) {

      interface Thresholds {
        [key: number]: number;
      }

      // const advisoryThresholds: Thresholds = { 30: 20, 60: 50, 90: 70, 120: 100 }; // 호우 주의보 기준 (mm)
      const advisoryThresholds: Thresholds  = { 30: 50, 60: 100, 90: 150, 120: 200 }; // 호우 경보 기준 (mm)
      const warningThresholds: Thresholds   = { 30: 50, 60: 100, 90: 150, 120: 200 }; // 호우 경보 기준 (mm)

  //    const totalRainfall = al.wl + amount;
      let totalRainfall = analyzeFlood.rainFall;
      let duration      = analyzeFlood.rainDuration;

      if (advisoryThresholds[duration] !== undefined) {
        if (totalRainfall >= warningThresholds[duration]) {
          this.setDemoValues();
          // return `[경보] XX 지역에 ${duration}분 동안 강우량 ${totalRainfall}mm로 호우 경보가 발효되었습니다.`;
        } else if (totalRainfall >= advisoryThresholds[duration]) {
          this.setDemoValues();
          // return `[주의보] XX 지역에 ${duration}분 동안 강우량 ${totalRainfall}mm로 호우 주의보가 발효되었습니다.`;
        } else {
          // console.log('nothing ~');
        }
      }
    }

    analyzeFlood.rainDuration = 0;
    analyzeFlood.rainFall     = 0;

  }

  private getStatus(amount: number): { status: string; color: string } {
    if (amount >= 20) {
      return { status: '위험', color: '#dc3545' };
    } else if (amount >= 15) {
      return { status: '주의', color: '#ffc107' };
    } else if (amount >= 10) {
      return { status: '관심', color: '#17a2b8' };
    } else {
      return { status: '정상', color: '#28a745' };
    }
  }

  private updateRainfallData() {
    const now = new Date();
    this.rainfallData = [
      {
        time: '현재',
        displayTime: '현재',
        amount: 5,
        ...this.getStatus(5)
      },
      {
        time: this.getTimeString(3),
        displayTime: '3시간 후',
        amount: 4,
        ...this.getStatus(4)
      },
      {
        time: this.getTimeString(6),
        displayTime: '6시간 후',
        amount: 3,
        ...this.getStatus(3)
      },
      {
        time: this.getTimeString(10),
        displayTime: '12시간 후',
        amount: 5,
        ...this.getStatus(5)
      }
    ];
  }

  private checkAlertStatus() {
    this.showAlert = this.rainfallData.some(data => data.amount >= 15);
  }

  private getTimeString(hoursToAdd: number): string {
    const date = new Date();
    date.setHours(date.getHours() + hoursToAdd);
    return `${date.getHours()}시`;
  }

  protected readonly onclick = onclick;

  openModal() {
    this.notificationService.noti.emit("");
    this.showAlert = false;

  }


  private setDemoValues() {
    this.rainfallData = [
      {
        time: '현재',
        displayTime: '현재',
        amount: 5,
        ...this.getStatus(5)
      },
      {
        time: this.getTimeString(3),
        displayTime: '3시간 후',
        amount: 8,
        ...this.getStatus(8)
      },
      {
        time: this.getTimeString(6),
        displayTime: '6시간 후',
        amount: 12,
        ...this.getStatus(12)
      },
      {
        time: this.getTimeString(10),
        displayTime: '12시간 후',
        amount: 15,
        ...this.getStatus(15)
      }
    ];

    // 데모 값으로 POI 데이터도 업데이트
    this.locationData = this.locationData.map(location => ({
      ...location,
      rainfall: Math.floor(Math.random() * 20) + 5 // 5-25 사이의 임의의 강우량
    }));

    if (this.isPopupVisible) {
      this.showRainfallPOIs();
    }
    this.checkAlertStatus();
  }

  // POI 관련 새로운 메서드들
  private showRainfallPOIs() {
    if (!this.viewer) return;

    this.hideRainfallPOIs(); // 기존 POI 제거

    this.locationData.forEach(location => {
      const status = this.getStatus(location.rainfall);
      const pointEntity = this.viewer.entities.add({
        position: Cesium.Cartesian3.fromDegrees(location.longitude, location.latitude),
        point: {
          pixelSize: 12,
          color: Cesium.Color.fromCssColorString(status.color),
          outlineColor: Cesium.Color.WHITE,
          outlineWidth: 2
        }
      });

      const labelEntity = this.viewer.entities.add({
        position: Cesium.Cartesian3.fromDegrees(location.longitude, location.latitude),
        label: {
          text: `${location.facilityName}\n강우량: ${location.rainfall}mm/h\n상태: ${status.status}`,
          font: "15px Pretendard Bold",
          fillColor: Cesium.Color.WHITE,
          style: Cesium.LabelStyle.FILL_AND_OUTLINE,
          outlineWidth: 2,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          pixelOffset: new Cesium.Cartesian2(0, -10),
          backgroundColor: Cesium.Color.fromAlpha(Cesium.Color.BLACK, 0.5)
        }
      });

      this.rainfallEntities[location.facilityName] = {
        point: pointEntity,
        label: labelEntity
      };
    });
  }

  private hideRainfallPOIs() {
    if (!this.viewer) return;

    Object.values(this.rainfallEntities).forEach(entities => {
      if (entities.point && this.viewer.entities.contains(entities.point)) {
        this.viewer.entities.remove(entities.point);
      }
      if (entities.label && this.viewer.entities.contains(entities.label)) {
        this.viewer.entities.remove(entities.label);
      }
    });
    this.rainfallEntities = {};
  }
}

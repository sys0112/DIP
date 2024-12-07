import { Component, OnInit, HostListener } from '@angular/core';
import { NotificationService } from '../notification-modal/notification.service';
import { analyzeFlood, GlobalEvtService } from '../global-evt.service';

interface RainfallData {
  time: string;
  displayTime: string;
  amount: number;
  status: string;
  color: string;
}

@Component({
  selector: 'app-rainfall-forecast',
  templateUrl: './rainfall-forecast.component.html',
  styleUrls: ['./rainfall-forecast.component.css']
})
export class RainfallForecastComponent implements OnInit {
  rainfallData: RainfallData[] = [];
  isPopupVisible: boolean = false;
  private isKeyPressed: { [key: string]: boolean } = {};
  showAlert: boolean = false;

  constructor(private notificationService: NotificationService, public globalEvtSvc: GlobalEvtService) {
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
        amount: 8,  // 관심 단계
        ...this.getStatus(8)
      },
      {
        time: this.getTimeString(6),
        displayTime: '6시간 후',
        amount: 12,  // 주의 단계
        ...this.getStatus(12)
      },
      {
        time: this.getTimeString(10),
        displayTime: '10시간 후',
        amount: 15,  // 위험 단계
        ...this.getStatus(15)
      }
    ];

    this.checkAlertStatus();
  }

  ngOnInit() {
    this.globalEvtSvc.DeptNameEvt.subscribe((evt) => {
      this.isPopupVisible = (evt == 'waterDept');
    })
    this.updateRainfallData();

    setInterval(() => this.checkRainfallDurationValue(), 3000);
    // 1분마다 데이터 업데이트
    // setInterval(() => this.updateRainfallData(), 60000);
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
        displayTime: '10시간 후',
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
}

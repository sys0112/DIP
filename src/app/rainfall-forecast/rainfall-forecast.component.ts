import { Component, OnInit, HostListener, Input, OnDestroy } from '@angular/core';
import { NotificationService } from '../notification-modal/notification.service';
import { analyzeFlood, GlobalEvtService } from '../global-evt.service';
import { RainfallForecastService } from './rainfall-forecast.service';
import { interval, Subscription } from 'rxjs';

interface RainfallData {
  time: string;
  displayTime: string;
  amount: number;
  status: string;
  color: string;
}

interface LocationData {
  facilityName: string;
  englishName: string;
  latitude: number;
  longitude: number;
  rainfall: number;
}

interface AlertLocation{
  facilityName: string;
  englishName: string;
  readTime? : Date; // 검사시간 
  eventTime? : Date; // 발생시간 
  sendTime? : Date; // 발송시간 
  isCheck? : number; // 발생확인 여부 
  f00? : number;
  f03? : number;
  f06? : number;
  f12? : number;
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
  maxRainfallFacility: string = '';
  rainingLocation : any;
  rainedLocation : any;
  private rainfallEntities: { [key: string]: { point: any; label: any } } = {};

  // 지역별 위치 데이터

  private locationData: LocationData[] = [
    { facilityName: "괴산군", englishName: "goesan", latitude: 36.81243056, longitude: 127.7888306, rainfall: 9 },
    { facilityName: "단양군", englishName: "danyang", latitude: 36.98178056, longitude: 128.3678417, rainfall: 6 },
    { facilityName: "보은군", englishName: "boeun", latitude: 36.48653333, longitude: 127.7316083, rainfall: 12 },
    { facilityName: "영동군", englishName: "yeongdong", latitude: 36.17205833, longitude: 127.7856111, rainfall: 10 },
    { facilityName: "옥천군", englishName: "okcheon", latitude: 36.30355, longitude: 127.5736333, rainfall: 15 },
    { facilityName: "음성군", englishName: "eumseong", latitude: 36.93740556, longitude: 127.6926222, rainfall: 11 },
    { facilityName: "제천시", englishName: "jecheon", latitude: 37.12976944, longitude: 128.1931528, rainfall: 8 },
    { facilityName: "증평군", englishName: "jeungpyeong", latitude: 36.78218056, longitude: 127.5832889, rainfall: 7 },
    { facilityName: "진천군", englishName: "jincheon", latitude: 36.98818056, longitude: 127.9281444, rainfall: 5 },
    { facilityName: "청주시", englishName: "cheongju", latitude: 36.63518611, longitude: 127.4895333, rainfall: 0 },
    { facilityName: "충주시", englishName: "chungju", latitude: 36.98818056, longitude: 127.9281444, rainfall: 0 }
  ];

  private alertlocationData: AlertLocation[] = [
    { facilityName: "괴산군", englishName: "goesan", f00: 0, f03:0, f06:0, f12:0,   isCheck : 0 },
    { facilityName: "단양군", englishName: "danyang", f00: 0, f03:0, f06:0, f12:0,  isCheck : 0  },
    { facilityName: "보은군", englishName: "boeun",   f00: 0, f03:0, f06:0, f12:0,  isCheck : 0 },
    { facilityName: "영동군", englishName: "yeongdong",   f00: 0, f03:0, f06:0, f12:0, isCheck : 0 },
    { facilityName: "옥천군", englishName: "okcheon",   f00: 0, f03:0, f06:0, f12:0,  isCheck : 0  },
    { facilityName: "음성군", englishName: "eumseong",   f00: 0, f03:0, f06:0, f12:0, isCheck : 0  },
    { facilityName: "제천시", englishName: "jecheon",   f00: 0, f03:0, f06:0, f12:0,  isCheck : 0  },
    { facilityName: "증평군", englishName: "jeungpyeong",  f00: 0, f03:0, f06:0, f12:0, isCheck : 0  },
    { facilityName: "진천군", englishName: "jincheon",  f00: 0, f03:0, f06:0, f12:0,  isCheck : 0 },
    { facilityName: "청주시", englishName: "cheongju",  f00: 0, f03:0, f06:0, f12:0, isCheck : 0 },
    { facilityName: "충주시", englishName: "chungju", f00: 0, f03:0, f06:0, f12:0,   isCheck : 0  }
  ];

  


  // 각 시간대별 강우량 데이터
  currentRainfall: number = 0;
  threeHourRainfall: number = 0;
  sixHourRainfall: number = 0;
  twelveHourRainfall: number = 0;
  facilityName: string;


  // 각 시간대별 상태
  currentStatus: { status: string; color: string } = { status: '정상', color: '#28a745' };
  threeHourStatus: { status: string; color: string } = { status: '정상', color: '#28a745' };
  sixHourStatus: { status: string; color: string } = { status: '정상', color: '#28a745' };
  twelveHourStatus: { status: string; color: string } = { status: '정상', color: '#28a745' };

  private updateSubscription?: Subscription;
  private dataRefreshInterval: number = 600000; // 10분 = 600000ms
  private selectedLocation: string = '';
  private readonly UPDATE_INTERVAL = 600000; // 10분

  constructor(private notificationService: NotificationService,
              public globalEvtSvc: GlobalEvtService,
              private rainfallService: RainfallForecastService) {
  }

  ngOnInit() {
    this.globalEvtSvc.DeptNameEvt.subscribe((evt) => {
      this.isPopupVisible = (evt == 'waterDept');
      if (this.isPopupVisible) {
        // this.showRainfallPOIs()
      } else {
        this.hideRainfallPOIs();
      }
    });

    // 초기 데이터 로드
    this.fetchAndUpdateData();

    // 10분마다 데이터 갱신
    // this.updateSubscription = interval(this.dataRefreshInterval).subscribe(() => {
    //
    // });
    setTimeout(() => {this.fetchAndUpdateData();},5000)

    setInterval(() => this.checkRainfallDurationValue(), 3000);

    //이 파일 사용 중 !!!
    setInterval(() => this.fullLocationUpdate(), 30000);

    // 지역 선택 이벤트 구독
    // debugger;
    this.rainfallService.rainFallFcstEvt.subscribe((evt) => {
      if (evt) {
        this.selectedLocation = evt;
        this.loadRainfallData(this.selectedLocation);
        // this.updateSelectedLocationData();
      }
    });
    // Refresh data every 5 minutes
    setInterval(() => this.loadRainfallData(), 5 * 60 * 1000);
  }
  
  //이 파일 사용 중 !!!
  fullLocationUpdate() {
    // let maxRainfallLocation = this.alertlocationData[0];
    let maxRainfallLocation: AlertLocation = { facilityName: "", englishName: "", f00: 0, f03:0, f06:0, f12:0,   isCheck : 0 };

    
    for (let i = 0; i < this.alertlocationData.length; i++) {

      fetch(`/calamityDept/assets/data/rainfall/rain_data/${this.alertlocationData[i].englishName}.json`)
      .then(response => response.json())
      .then(jsonData => {
        this.alertlocationData[i].f00 = parseFloat(jsonData.now_tm);
        this.alertlocationData[i].f03 = parseFloat(jsonData.thr_tm);
        this.alertlocationData[i].f06 = parseFloat(jsonData.six_tm);
        this.alertlocationData[i].f12 = parseFloat(jsonData.nin_tm);

        console.log(`✅ Data fetched for ${this.alertlocationData[i].englishName}:`, jsonData);
        Object.assign(this.alertlocationData[i], jsonData);
      })
      .catch(error => {
        console.warn(`No data found for ${this.alertlocationData[i].englishName}`);
      });
      
      

      if (this.alertlocationData[i].f00 > maxRainfallLocation.f00) {
        maxRainfallLocation = this.alertlocationData[i];  // f00 값이 더 큰 경우 maxRainfallLocation 업데이트
      }
      // console.log(`Index: ${i}, Value: ${this.alertlocationData[i]}`);
      // this.rainFallDataUpdate(this.alertlocationData[i]); 
      this.currentRainfall = maxRainfallLocation.f00;
      this.threeHourRainfall = maxRainfallLocation.f03;
      this.sixHourRainfall = maxRainfallLocation.f06;
      this.twelveHourRainfall = maxRainfallLocation.f12;
      this.facilityName = maxRainfallLocation.facilityName;


      if( maxRainfallLocation.f00 >= 15 || maxRainfallLocation.f03 >= 15 || maxRainfallLocation.f06 >= 15 || maxRainfallLocation.f12 >= 15 ) {
        maxRainfallLocation.eventTime = new Date();
        this.showAlert = true;
      } else {
        maxRainfallLocation.eventTime = null;
      }
    }
  }
  
  //이 파일 사용 중 !!!
  // rainFallDataUpdate(argLocal?: AlertLocation) {

  //   if (!argLocal) {
  //     console.log("argLocal is undefined");
  //     return;
  //   }

  //   console.log('Fetching rainfall data for:', argLocal.englishName);

  //   // this.rainfallService.getRainfallData(argLocal.englishName).subscribe(data => {
  //     // alertlocationData에서 해당 지역 데이터 찾기
  //     const locationData = this.alertlocationData.find(item => item.englishName === argLocal.englishName);

  //     if (!locationData) {
  //       console.warn(`해당 위치(${argLocal.englishName})에 대한 데이터를 찾을 수 없습니다.`);
  //       return;
  //     }

  //     // debugger;
  //     // argLocal.f00 = parseFloat(data.now_tm);
  //     // argLocal.f03 = parseFloat(data.thr_tm);
  //     // argLocal.f06 = parseFloat(data.six_tm);
  //     // argLocal.f12 = parseFloat(data.nin_tm);

  //     argLocal.f00 = locationData.f00;
  //     argLocal.f03 = locationData.f03;
  //     argLocal.f06 = locationData.f06;
  //     argLocal.f12 = locationData.f12;
  //     argLocal.readTime = new Date();

  //     //각 강수량 값 로그 출력
  //     console.log(`Rainfall values for ${argLocal.englishName}:`);
  //     console.log(`  f00 (Current rainfall): ${argLocal.f00}`);
  //     console.log(`  f03 (3-hour rainfall): ${argLocal.f03}`);
  //     console.log(`  f06 (6-hour rainfall): ${argLocal.f06}`);
  //     console.log(`  f12 (12-hour rainfall): ${argLocal.f12}`);


  //     if( this.rainedLocation.f00 = null ) {
  //       this.rainedLocation.f00 = 0;
  //     }

  //     if( this.rainedLocation.f00 >= argLocal.f00 ) {
  //       this.rainedLocation = this.rainedLocation ;
  //     } else {
  //       this.rainedLocation = argLocal; 
  //     }


  //     // this.maxRainfallFacility = maxFacility.facilityName;  // 최대 강수량 지역 업데이트
  //     // this.rainingLocation = maxFacility.facilityName;  // 최대 강수량 지역 업데이트

      
  //     if( argLocal.f00 >= 15 || argLocal.f03 >= 15 || argLocal.f06 >= 15 || argLocal.f12 >= 15 ) {
  //       argLocal.eventTime = new Date();
  //       this.showAlert = true;
  //     } else {
  //       argLocal.eventTime = null;
  //     }

  //     // this.currentStatus = this.rainfallService.getStatus(this.currentRainfall);
  //     // this.threeHourStatus = this.rainfallService.getStatus(this.threeHourRainfall);
  //     // this.sixHourStatus = this.rainfallService.getStatus(this.sixHourRainfall);
  //     // this.twelveHourStatus = this.rainfallService.getStatus(this.twelveHourRainfall);

  //     // Show alert if any rainfall is in dangerous level
  //     // this.showAlert = [this.currentRainfall, this.threeHourRainfall,
  //       // this.sixHourRainfall, this.twelveHourRainfall]
  //       // .some(rainfall => rainfall >= 70);
  //   // });
    

  // }

    //이 파일 사용 중 !!!
    rainFallDataUpdate(argLocal?: AlertLocation) {

      if (!argLocal) {
        console.log("argLocal is undefined");
        return;
      }

      console.log('Fetching rainfall data for:', argLocal.englishName);
  
        // JSON 파일 경로 설정
      const jsonFilePath = `/assets/data/rainfall/rain_data/${argLocal.englishName}.json`;

      try {
        // JSON 파일 존재 시 읽고, `argLocal` 업데이트
        const jsonData = require(jsonFilePath);
        Object.assign(argLocal, jsonData, { readTime: new Date() });
      } catch (error) {
        console.warn(`No data found for ${argLocal.englishName} at ${jsonFilePath}`);

  }

        // 각 강수량 값 로그 출력
        // console.log(`Rainfall values for ${argLocal.englishName}:`);
        // console.log(`  f00 (Current rainfall): ${argLocal.f00}`);
        // console.log(`  f03 (3-hour rainfall): ${argLocal.f03}`);
        // console.log(`  f06 (6-hour rainfall): ${argLocal.f06}`);
        // console.log(`  f12 (12-hour rainfall): ${argLocal.f12}`);
  
  
        
        if( argLocal.f00 >= 15 || argLocal.f03 >= 15 || argLocal.f06 >= 15 || argLocal.f12 >= 15 ) {
          argLocal.eventTime = new Date();
          this.showAlert = true;
        } else {
          argLocal.eventTime = null;
        }

      
  
    }

  

  loadRainfallData(location?: string) {
    this.rainfallService.getRainfallData(location).subscribe(data => {
      // debugger;
      this.currentRainfall = parseFloat(data.now_tm);
      this.threeHourRainfall = parseFloat(data.thr_tm);
      this.sixHourRainfall = parseFloat(data.six_tm);
      this.twelveHourRainfall = parseFloat(data.nin_tm);

      this.currentStatus = this.rainfallService.getStatus(this.currentRainfall);
      this.threeHourStatus = this.rainfallService.getStatus(this.threeHourRainfall);
      this.sixHourStatus = this.rainfallService.getStatus(this.sixHourRainfall);
      this.twelveHourStatus = this.rainfallService.getStatus(this.twelveHourRainfall);

      // Show alert if any rainfall is in dangerous level
      this.showAlert = [this.currentRainfall, this.threeHourRainfall,
        this.sixHourRainfall, this.twelveHourRainfall]
        .some(rainfall => rainfall >= 90);
      this.checkAlertStatus();

      // POI 업데이트
      if (this.isPopupVisible) {
        this.showRainfallPOIs();
      }

      console.log('강우량 데이터 갱신 완료:', new Date().toLocaleString());
    });
  }


  ngOnDestroy() {
    this.hideRainfallPOIs();
    if (this.updateSubscription) {
      this.updateSubscription.unsubscribe();
    }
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
          // this.setDemoValues();
          // return `[경보] XX 지역에 ${duration}분 동안 강우량 ${totalRainfall}mm로 호우 경보가 발효되었습니다.`;
        } else if (totalRainfall >= advisoryThresholds[duration]) {
          // this.setDemoValues();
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

  private setDemoValues() {
    // 현재 시간
    this.currentRainfall = 5;
    this.currentStatus = this.getStatus(this.currentRainfall);

    // 3시간 후
    this.threeHourRainfall = 8;
    this.threeHourStatus = this.getStatus(this.threeHourRainfall);

    // 6시간 후
    this.sixHourRainfall = 12;
    this.sixHourStatus = this.getStatus(this.sixHourRainfall);

    // 12시간 후
    this.twelveHourRainfall = 15;
    this.twelveHourStatus = this.getStatus(this.twelveHourRainfall);

    // 데모 값으로 POI 데이터도 업데이트
    this.locationData = this.locationData.map(location => ({
      ...location,
      rainfall: Math.floor(Math.random() * 20) + 5
    }));

    if (this.isPopupVisible) {
      // this.showRainfallPOIs();
    }

    this.checkAlertStatus();
  }

  private checkAlertStatus() {
    this.showAlert =
      this.currentRainfall >= 15 ||
      this.threeHourRainfall >= 15 ||
      this.sixHourRainfall >= 15 ||
      this.twelveHourRainfall >= 15;
  }



  private fetchAndUpdateData() {
  }

  private updateSelectedLocationData() {
  }
}

import {AfterViewInit, Component, ElementRef, HostListener, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {AvailableApiCount, CoronaHttpService, CoronaStatus, CoronaStatusInfo, HeatMapGeoInfo, RankLocation} from '../corona-http.service';
import {HttpClient} from '@angular/common/http';
import {ViewerService} from '../../viewer.service';
import {AppService} from '../../app.service';
import {SnackbarService} from '../../snackbar/snackbar.service';
import {LocaInfoService} from '../../corona-loca-info/loca-info.service';
import {catchError} from 'rxjs/operators';
import * as cesiumjs from "cesiumjs-heat";
import {InfectionType, SettingsService} from '../../config/settings.service';
import {Settings} from 'http2';
import {MatBottomSheet, MatBottomSheetRef} from '@angular/material/bottom-sheet';
import {InfectionSettingComponent} from '../../config/infection-setting/infection-setting.component';

declare const Cesium: any;

@Component({
  selector: 'app-index',
  templateUrl: './coroan-index.component.html',
  styleUrls: ['./infection-index.component.css']
})
export class InfectionIndexComponent implements OnInit, AfterViewInit, OnDestroy{
  title = 'infection-city-client';
  coronaStatus: CoronaStatusInfo = {
    qutn: ``,
    dead: ``,
    udrIsp: ``,
    cfmPat: ``,
    qutnItvl: ``,
    cfmPatItvl: ``,
    deadItvl: ``,
    udrIspItvl: ``,
    deadUpDown: ``,
    cfmPatUpDown: ``,
    qutnUpDown: ``,
    udrIspUpDown: ``
  };
  heatMap: any;
  availableApiCnt: AvailableApiCount = {
    all: 0,
    use: 0
  };
  menu: any;
  viewer: any;
  locaInfoDispType: any = 0;
  durationInfo = `2`;
  top: RankLocation = {
    count: 0,
    location: ""
  };
  mid: RankLocation = {
    count: 0,
    location: ""
  };
  btm: RankLocation = {
    count: 0,
    location: ""
  };
  infectionType: InfectionType;
  constructor(private http: HttpClient, private coronaSvc: CoronaHttpService,
              private viewerSvc: ViewerService, private appSvc: AppService, private snackSvc: SnackbarService,
              private locaInfoSvc: LocaInfoService, private settingsSvc: SettingsService,
              private bottomSheet: MatBottomSheet) {
    this.infectionType = settingsSvc.infectionType;
  }

  ngOnDestroy(): void {
    this.locaInfoSvc.locaInfoEvent.emit(undefined);
  }

  ngOnInit(): void {
  }

  /**
   * viewer가 초기화 된 후 Init 합니다
   */
  intervalInit(): void {
    const p = setInterval(() => {
      this.viewer = this.viewerSvc.viewer;
      if (this.viewer !== undefined) {
        this.intervalFn();
        clearInterval(p);
      }
    }, 1000);
  }

  /**
   * 초기화 하는 함수에 대하여 정의
   */
  initProcSetInterval(): void {
    this.setCoronaInfo();
    this.setHeatMapAndBillboardPOI();
    this.renderAvailableCnt();
    this.setRankCoronaInfo();
  }

  /**
   * 초기화 하는 함수에 대하여 정의
   */
  initProcSetOnece(): void {
    this.setCoronaInfo();
    this.setHeatMapAndBillboardPOI();
    this.renderAvailableCnt();
    this.initThisLocation();
    this.setRankCoronaInfo();
    this.setInfectionSetting();
  }


  renderAvailableCnt(): void {
    this.coronaSvc.getAvailableCount().subscribe(p => {
      this.availableApiCnt = p;
    });
  }

  /**
   * 코로나 자료를 가시화 합니다
   * @param data 코로나 상태
   */
  renderCoronaStatus(data: CoronaStatus): void {
    let deadUpDown = ``;
    let cfmPatUpDown = ``;
    let qutnUpDown = ``;
    let udrIspUpDown = ``;
    if (data.deadItvl.split(' ')[0] === '+') {
      deadUpDown = `▲`;
    } else {
      deadUpDown = `▼`;
    }
    if (data.cfmPatItvl.split(' ')[0] === '+') {
      cfmPatUpDown = `▲`;
    } else {
      cfmPatUpDown = `▼`;
    }
    if (data.qutnItvl.split(' ')[0] === '+') {
      qutnUpDown = `▲`;
    } else {
      qutnUpDown = `▼`;
    }
    if (data.udrIspItvl.split(' ')[0] === '+') {
      udrIspUpDown = `▲`;
    } else {
      udrIspUpDown = `▼`;
    }
    const result: CoronaStatusInfo = {
      qutn: data.qutn,
      dead: data.dead,
      udrIsp: data.udrIsp,
      cfmPat: data.cfmPat,
      qutnItvl: data.qutnItvl.split(' ')[1],
      cfmPatItvl: data.cfmPatItvl.split(' ')[1],
      deadItvl: data.deadItvl.split(' ')[1],
      udrIspItvl: data.udrIspItvl.split(' ')[1],
      deadUpDown,
      cfmPatUpDown,
      qutnUpDown,
      udrIspUpDown
    };
    this.coronaStatus = result;
  }

  /**
   * 5초에 한번씩 주기적으로 함수를 호출합니다
   */
  intervalFn(): any {
    this.initProcSetOnece();
    setInterval(() => {
      this.initProcSetInterval();
    }, 600000);
  }

  private coronaInfoError(): any {
    const data: CoronaStatus = {
      udrIspItvl: `+ 0`,
      qutnItvl: `+ 0`,
      cfmPatItvl: `+ 0`,
      deadItvl: `+ 0`,
      qutn: `0`,
      cfmPat: `0`,
      udrIsp: `0`,
      dead: `0`,
    };
    this.renderCoronaStatus(data);
  }

  /**
   * Http로 자료를 가지고와 코로나 정보를 가시화 한다.
   */
  setCoronaInfo(): any {
    try {
      this.coronaSvc.getCoronaStatus().pipe(catchError(this.coronaInfoError())).subscribe(
        (data: any) => {
          this.renderCoronaStatus(data.data);
        }
      );
    } catch (e) {
      console.error(e);
    }
  }

  /**
   * 코로나 위험 시설에 대한 실시간 랭킹을 알려줍니다
   */
  setRankCoronaInfo(): void {
    this.coronaSvc.getRankCorona(this.appSvc.durationInfo).subscribe(p => {
      const top = p[0];
      const mid = p[1];
      const btm = p[2];
      this.top = top;
      this.mid = mid;
      this.btm = btm;
    });
  }

  setInfectionSetting(): void {
    this.settingsSvc.infectionTypeEvent.subscribe(p => {
      this.infectionType = p;
    });
  }

  /**
   * Http로 자료를 가져와 HeatMap 가시화 자료 전처리를 한다.
   */
  setHeatMapAndBillboardPOI(): void {
    const durationInfo = this.appSvc.durationInfo;
    this.coronaSvc.getCoronaDuration(parseFloat(durationInfo)).subscribe( p => {
      const result = p.map((map, obj) => {
        return {x: map.lon, y: map.lat, value: map.value, place: map.place};
      });
      this.viewerSvc.emptyCBEntitiy();
      result.forEach(map => {
        if (map.value >= 90) {
          this.viewerSvc.createCoronaBillboardLabel(map.place + `(${map.value})`, map.x, map.y, 2);
        } else if (map.value >= 60) {
          this.viewerSvc.createCoronaBillboardLabel(map.place + `(${map.value})`, map.x, map.y, 1);
        } else {
          this.viewerSvc.createCoronaBillboardLabel(map.place + `(${map.value})`, map.x, map.y, 0);
        }
      });
      this.renderHeatMap(result);
    });
  }

  /**
   * HeatMap 정보를 가시화 한다
   * @param data Heat맵 데이터 정보
   * @param bbox Heat맵을 커버할 범위
   */
  renderHeatMap(data: Array<HeatMapGeoInfo>, bbox?: any | undefined): void {
    if (bbox === undefined) {
      // south Latitude, north Latitude, west Longitude, east Longitude
      // https://gist.github.com/graydon/11198540
      bbox = [126.117397903, 34.3900458847, 129.468304478, 38.6122429469];
    }
    const getHeat = cesiumjs.default;
    const CesiumHeat = getHeat(Cesium);
    if (this.heatMap) {
      this.heatMap.destory();
    }

    this.heatMap = new CesiumHeat(
      // cesium viewer
      this.viewer,

      // data list, each has x, y, and value | 数据数组，每个包含 x,y,value字段
      {
        autoMaxMin: true,       // 自动计算最大值和最小值
        min: 0,                 // 指定最小值，autoMaxMin时无效，非autoMaxMin时必填
        max: 100,               // 指定最大值，autoMaxMin时无效，非autoMaxMin时必填
        data
      },

      // bbox for heatmap | 只在范围内显示热力图拉近会清晰些，不填默认整个地球但拉近后巨模糊
      bbox,

      // heatmap.js construction | heatmap.js的构造配置，不填默认如下，参考 https://www.patrick-wied.at/static/heatmapjs/docs.html
      {
        radius: 1,
        maxOpacity: 0.8,
        minOpacity: 0.15,
        blur: 1,
        gradient: {
          // enter n keys between 0 and 1 here
          // for gradient color customization
          '.3': '#396CB0',
          '.6': '#A3CE33',
          '.9': '#ED3C43',
        }
      },
      // auto radius change with height | 높이에 따라 핫스팟의 방사를 자동으로 제어하며 기본값은 다음과 같습니다.
      {
        enabled: true,
        min: 6000000,   // 최소 높이에 해당하는 방사 minRadius
        max: 10000000,  // 최대 높이에 해당하는 방사 minRadius
        maxRadius: 50,
        minRadius: 1,
      },
      // auto resize canvas | bbox 모양에 따라 캔버스 모양을 자동으로 제어하며 기본값은 다음과 같으며 캔버스 영역이 클수록 더 선명하고 고정됩니다.
      {
        autoResize: true,   // 是否自动调整canvas
        totalArea: 360 * 1 * 720 * 1,  // 总面积，如果自动，必填，如果不自动，无效
        width: 720 * 1, // canvas宽度，如果不自动，必填，如果自动，无效
        height: 360 * 1, // canvas高度，如果不自动，必填，如果自动，无效
      });
  }

  /**
   * 현재 GIS 위치로 이동하고 위치에 라벨을 생성합니다.
   */
  initThisLocation(): any {
    navigator.geolocation.getCurrentPosition((position) => {
      if (position.coords === undefined) {
        this.snackSvc.openSnackBar("현재 위치 정보를 받아올 수 없습니다");
        return;
      }
      const lon = position.coords.longitude;
      const lat = position.coords.latitude;
      this.viewerSvc.setView(lon, lat, 2000);
      this.initPointAndInfo(lon, lat);
    });
  }

  initPointAndInfo(lon: number, lat: number): void {
    this.viewerSvc.createPointAndLabel("sample", "현재 위치", lon, lat);
    this.locaInfoSvc.addLocaInfoAndDangerInfoShow({
      pl: "현재 위치",
      addr: "",
      lon: lon + "",
      lat: lat + ""
    });
  }

  /**
   * 현재 GIS 위치로 이동합니다.
   */
  flyToThis(): any {
    navigator.geolocation.getCurrentPosition((position) => {
      if (position.coords === undefined) {
        this.snackSvc.openSnackBar("현재 위치 정보를 받아올 수 없습니다");
        return;
      }
      const lon = position.coords.longitude;
      const lat = position.coords.latitude;
      this.viewerSvc.flyTo(position.coords.longitude, position.coords.latitude, 2000);
      this.initPointAndInfo(lon, lat);
    });
  }

  ngAfterViewInit(): void {
    this.intervalInit();
    // this.viewerSvc.showPosition();
    const img = window.document.createElement(`img`);
    img.src = "/img/dosiwa.png";
    img.style.marginLeft = "10px";
    img.style.marginTop = "10px";
    img.style.height = "20px";
    const node = window.document.getElementsByClassName('cesium-viewer-bottom');
    const p = node.item(0);
    if ( p !== null) {
      p.append(img);
    }
  }

  @HostListener('window:keydown', ['$event'])
  onKeyPress($event: KeyboardEvent): any {
    if (($event.ctrlKey || $event.metaKey) && $event.keyCode === 67) {
      console.log('CTRL + C');
      this.copyToClipboard(this.viewerSvc.realTimePos);
    }
    if (($event.ctrlKey || $event.metaKey) && $event.keyCode === 86) {
      console.log('CTRL +  V');
    }
  }

  copyToClipboard(item: string): any {
    document.addEventListener('copy', (e: ClipboardEvent) => {
      if (e.clipboardData !== null) {
        e.clipboardData.setData('text/plain', (item));
        e.preventDefault();
        document.removeEventListener('copy', event => {});
      }
    });
    document.execCommand('copy');
  }

  durationChagne(value: string): void {
    this.appSvc.durationInfo = value;
    this.setHeatMapAndBillboardPOI();
    this.setRankCoronaInfo();
  }

  changeInfection(): void {
    this.bottomSheet.open(InfectionSettingComponent);
  }
}

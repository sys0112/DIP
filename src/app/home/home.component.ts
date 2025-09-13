import { AfterViewInit, ChangeDetectorRef, Component, ViewChild } from '@angular/core';
import { CesiumComponent } from '../cesium/cesium.component';
import { CesiumService } from '../cesium/service/cesium.service';
import { DataShareService } from '../main/common-service/data-share.service';
import { AreaViewerLevel, CesiumBackgroundService } from '../cesium/service/cesium-background.service';
import { CesiumTileService } from '../cesium/service/cesium-tile.service';
import { AuthService } from '../services/auth.service';
import { CctvComponentData } from '../interface/cctv.interface';
import { GlobalEvtService } from '../global-evt.service';
import { DamDataService, DamLevel } from '../components/popup/disaster/services/dam-data.service'
import { environment } from '../../environments/environment';

declare const Cesium: any;
declare const $:any;

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements AfterViewInit {
  menu: string = 'ALL'; // 기본값 설정
  showMenu: string ='calamityDept';

  @ViewChild(CesiumComponent) cesiumComponent: CesiumComponent | undefined;

  constructor(private cesiumService: CesiumService,
              private dataShareService: DataShareService,
              private cesiumBackgroundService: CesiumBackgroundService,
              private cesiumTileService: CesiumTileService,
              public authService: AuthService,
              public globalEvtSvc: GlobalEvtService,
              private cdr: ChangeDetectorRef,  // ChangeDetectorRef 추가
              private damDataService: DamDataService
              ) {
    this.vworld_key = environment.vworldAPIKey;

    // parse http://localhost:4200/calamityDept, http://localhost:4200/waterDept, etc.
    const url = window.location.href;
    const urlArr = url.split('/');
    const urlDept = urlArr[urlArr.length - 1];
    if (urlDept == 'calamityDept' || urlDept == 'calamitydept') {
      this.showMenu = 'calamityDept';
    } else if (urlDept == 'waterDept') {
      this.showMenu = 'waterDept';
    } else if (urlDept == 'sinkholeMap') {
      this.showMenu = 'sinkholeMap';
    } else if (urlDept == 'landslideMap') {
      this.showMenu = 'landslideMap';
    } else {
      this.showMenu = 'calamityDept';
    }
  }


  title = 'DIP System';

  /** viewer 객체 **/
  viewer: any = undefined;
  subViewer: any = undefined;

  /** 빌딩 타일 객체 **/
  buildingTile: any = undefined;

  chartActive:boolean = true;
  chartDetailActive:boolean = true;

  /** 하단 높이, 각도 정보 **/
  cameraHeight: any = '';
  cameraAngle = '';

  setMenu(menuType: string) {
    this.globalEvtSvc.menuEvt.emit(menuType);
  }
  ngAfterViewInit(): void {
    this.globalEvtSvc.DeptNameEvt.emit(this.showMenu);
    // viewer 초기화를 setTimeout으로 감싸기
    setTimeout(() => {
      this.viewer = this.cesiumService.initViewer();
      this.viewer.scene.screenSpaceCameraController.minimumZoomDistance = 500;
      // this.viewer.scene.screenSpaceCameraController.maximumZoomDistance = 200000;
      // this.cesiumBackgroundService.loadArea2(this.viewer);

      // this.viewer.camera.moveEnd.addEventListener(() => {
      //   this.cameraHeight = this.viewer.camera.positionCartographic.height.toFixed(0);
      //   this.cameraAngle = Math.abs(Cesium.Math.toDegrees(this.viewer.camera.pitch)).toFixed(1);
      //   if (this.cameraHeight > 50000) {
      //     this.cesiumBackgroundService.showArea(this.viewer, AreaViewerLevel.HIGH);
      //   } else {
      //     this.cesiumBackgroundService.showArea(this.viewer, AreaViewerLevel.MIDDLE);
      //   }
      // });

      this.buildingTile = this.cesiumTileService.load3DBuildingTile(this.viewer);
      $('.cesium-viewer-bottom').hide();

      // 변화 감지 수동 실행
      this.cdr.detectChanges();
    });
  }


  /** cctv 컴포넌트 활성화 유무 **/
  cctvComponentActive: boolean | undefined = false;
  cctvComponentData: CctvComponentData | undefined;
  vworld_key: string;

  onClickChartDetail($event: { chartType: string, chartData: any, chartDataType: string }) {}

  onSubViewer($event: {subViewerState: any}) {
    if($event.subViewerState == 'open') {
      this.cesiumComponent?.openSubViewer();
      // this.subViewer = this.cesiumService.initSubViewer();
    }
    else {
      this.subViewer = null;
      this.cesiumService.destroySubViewer();
      this.cesiumComponent?.closeSubViewer();
    }
  }

  openPopup() {
    // http://localhost:4200/cctv
    const domain = window.location.origin;
    window.open(domain+'/cctv', 'cctv', 'width=800, height=600, left=100, top=100');
  }

  setDeptName(menu: string) {
    this.showMenu = menu;
    this.globalEvtSvc.DeptNameEvt.emit(menu);
  }

  focusOnRegion(regionName: string) {
    this.globalEvtSvc.landslideRegionFocusEvt.emit(regionName);
  }
}

import {Component, OnInit, ViewChild} from '@angular/core';
import {CesiumService} from "./cesium/service/cesium.service";
import {CesiumComponent} from "./cesium/cesium.component";
declare const Cesium: any;
import {DataShareService} from "./main/common-service/data-share.service";
import {CctvComponentData} from "./interface/cctv.interface";
import {CctvComponent} from "./main/module/cctv/cctv.component";
import {AreaViewerLevel, CesiumBackgroundService} from "./cesium/service/cesium-background.service";
import {CesiumTileService} from "./cesium/service/cesium-tile.service";

declare const $:any;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{

  @ViewChild(CesiumComponent) cesiumComponent: CesiumComponent | undefined;
  @ViewChild(CctvComponent) cctvComponent: CctvComponent | undefined;

  constructor(private cesiumService: CesiumService,
              private dataShareService: DataShareService,
              private cesiumBackgroundService: CesiumBackgroundService,
              private cesiumTileService: CesiumTileService) { }

  title = '기상DT';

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

  /** cctv 컴포넌트 활성화 유무 **/
  cctvComponentActive: boolean | undefined = false;
  cctvComponentData: CctvComponentData | undefined;

  ngOnInit() {
    this.dataShareService.currentMessage.subscribe(cctvComponentData => {
      this.cctvComponentData = cctvComponentData;
      this.onCctv(cctvComponentData);
    });

    this.viewer = this.cesiumService.initViewer();
    this.viewer.scene.screenSpaceCameraController.minimumZoomDistance = 500;
    this.viewer.scene.screenSpaceCameraController.maximumZoomDistance = 200000;
    this.cesiumBackgroundService.loadArea2(this.viewer);
    this.viewer.camera.moveEnd.addEventListener(() => {
      this.cameraHeight = this.viewer.camera.positionCartographic.height.toFixed(0);
      // debugger;
      this.cameraAngle = Math.abs(Cesium.Math.toDegrees(this.viewer.camera.pitch)).toFixed(1);
      if (this.cameraHeight  > 50000) {
        this.cesiumBackgroundService.showArea(this.viewer, AreaViewerLevel.HIGH);
      } else {
        this.cesiumBackgroundService.showArea(this.viewer, AreaViewerLevel.MIDDLE);
      }
    });

    // this.cesiumBackgroundService.loadRiver(this.viewer);
    // this.cesiumBackgroundService.loadRoad(this.viewer, AreaViewerLevel.LOW);

    this.buildingTile = this.cesiumTileService.load3DBuildingTile(this.viewer);


    $('.cesium-viewer-bottom').hide();
  }

  onClickChartDetail($event: { chartType: string, chartData: any, chartDataType: string }) {}

  onSubViewer($event: {subViewerState: any}) {
    if($event.subViewerState == 'open') {
      this.cesiumComponent?.openSubViewer();
      this.subViewer = this.cesiumService.initSubViewer();
    }
    else {
      this.subViewer = null;
      this.cesiumService.destroySubViewer();
      this.cesiumComponent?.closeSubViewer();
    }
  }

  onCctv(cctvComponentData: any) {
    console.log(cctvComponentData);
    console.log('onCctv : appComponent', cctvComponentData.isComponentActive);
    if(cctvComponentData.isComponentActive) {
      this.cctvComponentActive = cctvComponentData.isComponentActive;
      this.cctvComponentData = cctvComponentData;
    }
    else {
      this.cctvComponentActive = false;
    }
  }
}

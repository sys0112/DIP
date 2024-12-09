import {Injectable} from '@angular/core';
import {CesiumCameraService} from "./cesium-camera.service";
import {CesiumCameraTestService} from "./cesium-camera-test.service";
import { environment } from '../../../environments/environment';
declare const Cesium: any;

@Injectable({
  providedIn: 'root'
})
export class CesiumService {

  private viewer: any;
  private subViewer: any;

  private cameraEventListenerBySubViewerCamera: any;

  constructor(private cesiumCameraService: CesiumCameraService,
              private cesiumCameraTestService: CesiumCameraTestService) { }

  initViewer() {

    Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiI3NjgxYmRmZi03NDAyLTRmODctYTNmNy1jYTdkYjA3Y2EzYjkiLCJpZCI6MTIxMTM0LCJpYXQiOjE2NzM1MDc4NzV9.BFP3I0LaY_plMhIMisnmNtNo3QNc5XRTJnyFYHPB33c';
    // Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiIwODQyYTcyMS1kMThjLTQ2NjctYjU4My1mYjAxNzUyMmY5NWIiLCJpZCI6MTIxMTM0LCJpYXQiOjE2NzM1MDc4Mjh9.D4A_98tWKFLDfcGB0TMCL5m8yrohjamGkDFgsHvmcfg';
    const vworld_key = environment.vworldAPIKey;


    var layers = [{layer : 'Base', tileType : 'png'},
      {layer : 'gray', tileType : 'png'},
      {layer : 'midnight', tileType : 'png'},
      {layer : 'Hybrid', tileType : 'png'},
      {layer : 'Satellite', tileType : 'jpeg'} ]

    var selLayer = layers[0];
    var wms = new Cesium.WebMapTileServiceImageryProvider({
      url : `http://api.vworld.kr/req/wmts/1.0.0/${vworld_key}/${selLayer.layer}/{TileMatrix}/{TileRow}/{TileCol}.${selLayer.tileType}`,
      layer : 'Base',
      style : 'default',
      maximumLevel: 19,
      credit : new Cesium.Credit('VWorld Korea')
    });

    let options = {
      // use Sentinel-2 instead of the default Bing Maps because Bing Maps sessions is limited
      // imageryProvider: new Cesium.IonImageryProvider({ assetId: 2 }),
      imageryProvider: wms,
      terrainProvider: Cesium.createWorldTerrain(), //기본 지형정보
      baseLayerPicker: false,
      geocoder: false,
      infoBox: false,
      scene3DOnly: true,
      timeline: false,
      animation: false,
      navigationHelpButton : false,
      homeButton: false,
      fullscreenButton: false,
      contextOptions: {
        webgl: {
          preserveDrawingBuffer: true
        }
      }
    }
    this.viewer = new Cesium.Viewer('cesium-container', options);

    // 카메라 고도 감시 이벤트 추가
    this.viewer.camera.changed.addEventListener(() => {
      this.checkCameraAltitude();
    });

    // this.cesiumCameraService.setDefaultZoomAmount(this.viewer, 30000);
    this.cesiumCameraService.setDefaultFlyTo(this.viewer);

    // this.viewer.scene.globe.material = Cesium.createElevationBandMaterial({
    //   scene : this.viewer.scene,
    //   layers : [{
    //     entries : [{
    //       height : 0,
    //       color : new Cesium.Color(0.0, 0.0, 0.0, 1.0)
    //     }, {
    //       height : 1200,
    //       color : new Cesium.Color(1.0, 1.0, 1.0, 1.0)
    //     }],
    //     extendDownwards : true,
    //     extendUpwards : true,
    //   }, {
    //     entries : [{
    //       height : 7000.0,
    //       color : new Cesium.Color(1.0, 0.0, 0.0, 0.5)
    //     }, {
    //       height : 7100.0,
    //       color : new Cesium.Color(1.0, 0.0, 0.0, 0.5)
    //     }]
    //   }]
    // });

    // this.viewer.scene.primitives.add(Cesium.createOsmBuildings());

    // this.cesiumCameraTestService.getLocationInformation(this.viewer);
    return this.viewer;
  }

  /** 참조 소스
   * https://sandcastle.cesium.com/?src=Multiple%20Synced%20Views.html&label=All
   * **/
  // initSubViewer() {
  //
  //   Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiI3NjgxYmRmZi03NDAyLTRmODctYTNmNy1jYTdkYjA3Y2EzYjkiLCJpZCI6MTIxMTM0LCJpYXQiOjE2NzM1MDc4NzV9.BFP3I0LaY_plMhIMisnmNtNo3QNc5XRTJnyFYHPB33c';
  //   let options = {
  //     // terrainProvider: Cesium.createWorldTerrain(), //지형정보
  //     baseLayerPicker: false,
  //     geocoder: false,
  //     infoBox: false,
  //     scene3DOnly: true,
  //     timeline: false,
  //     animation: false,
  //     navigationHelpButton : false,
  //     homeButton: false,
  //     fullscreenButton: false,
  //     contextOptions: {
  //       webgl: {
  //         preserveDrawingBuffer: true
  //       }
  //     }
  //   }
  //   this.subViewer = new Cesium.Viewer('cesium-container-sub', options);
  //
  //   // Since the 2D view follows the 3D view, we disable any
  //   // camera movement on the 2D view
  //   this.subViewer.scene.screenSpaceCameraController.enableRotate = false;
  //   this.subViewer.scene.screenSpaceCameraController.enableTranslate = false;
  //   this.subViewer.scene.screenSpaceCameraController.enableZoom = false;
  //   this.subViewer.scene.screenSpaceCameraController.enableTilt = false;
  //   this.subViewer.scene.screenSpaceCameraController.enableLook = false;
  //
  //   // Apply our sync function every time the 3D camera view changes
  //   this.cameraEventListenerBySubViewerCamera = this.viewer.camera.changed.addEventListener( () => {
  //     this.cesiumCameraService.lookAtViewer(this.viewer, this.subViewer);
  //   });
  //
  //   this.cesiumCameraService.lookAtViewer(this.viewer, this.subViewer);
  //   this.viewer.camera.percentageChanged = 0.01;
  //
  //   return this.subViewer;
  // }

  // 카메라 고도를 체크하는 메서드
  checkCameraAltitude2() {
    const altitude = this.viewer.camera.positionCartographic.height; // 카메라의 고도 가져오기
    if (altitude > 100) {
      console.log(`카메라 고도: ${altitude} 미터 - 100 미터를 초과했습니다.`);
      this.viewer.entities.label.show = false;
      this.viewer.entities.values.forEach(entity => {
        // if (entity.position && entity.position.elevation > 1000) {
          entity.label.show = false;
          console.log("onWheelEvent 13")
        // }
        console.log("onWheelEvent 14")
      });
    }
  }

    // 카메라 고도를 체크하는 메서드
  checkCameraAltitude() {
    const altitude = this.viewer.camera.positionCartographic.height; // 카메라의 고도 가져오기
    console.log(`카메라 고도: ${altitude} 미터. `);
    if (altitude > 100000) {
      console.log(`카메라 고도: ${altitude} 미터. `);
      
      // 모든 엔티티의 라벨을 숨김
      this.viewer.entities.values.forEach(entity => {
        if (entity.label) {
          entity.label.show = false; // 라벨 숨기기
        }
      });
    } else {
      // 고도가 100미터 이하일 경우 라벨을 다시 보이게 할 수 있습니다.
      this.viewer.entities.values.forEach(entity => {
        if (entity.label) {
          entity.label.show = true; // 라벨 보이기
        }
      });
    }
  }

  destroySubViewer() {
    this.cameraEventListenerBySubViewerCamera();
    this.subViewer.destroy();
    this.subViewer = null;
  }
}

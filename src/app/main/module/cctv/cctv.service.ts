import { Injectable } from '@angular/core';
import {DataRequestService} from "../../common-service/data-request.service";
import {CctvComponentData, CctvRequest, CctvResponseInterface} from "../../../interface/cctv.interface";
import {Observable} from "rxjs";
declare const Cesium: any;
import {CesiumNaming} from "../../../common/cesium-naming";
import {CesiumEntityService} from "../../../cesium/service/cesium-entity.service";
import {DataShareService} from "../../common-service/data-share.service";

@Injectable({
  providedIn: 'root'
})
export class CctvService {

  constructor(private dataRequestService: DataRequestService,
              private cesiumEntityService: CesiumEntityService,
              private dataShareService: DataShareService) { }

  requestCctv():Observable<any> {
    let minX = 126.78;
    let maxX = 127.19;
    let minY = 37.44;
    let maxY = 37.69;
    minX = 127.2756504569716
    maxX = 128.65209649875746
    minY = 36.01220683499378
    maxY = 37.258334282131955
    let cctvRequest: CctvRequest = new CctvRequest(minX, maxX, minY, maxY);
    return this.dataRequestService.requestGetWithParams('https://openapi.its.go.kr:9443/cctvInfo', cctvRequest.getHttpParams());
  }

  showCctvBillboard(viewer: any, data: CctvResponseInterface) {
    data.response.data.forEach((item, index, array) => {
      viewer.entities.add({
        position: Cesium.Cartesian3.fromDegrees(parseFloat(item.coordx), parseFloat(item.coordy)),
        id: CesiumNaming.BILLBOARD_ENTITY_CCTV + CesiumNaming.UUID(),
        cctvName : item.cctvname,
        cctvUrl  : item.cctvurl,
        billboard: {
          image: "/assets/static/images/marker_cctv.png",
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
          distanceDisplayCondition: new Cesium.DistanceDisplayCondition(10000, 200000),
          },
        });
      }
    );

    let eventHandler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
    let cctvBillboardEntity: any;

    eventHandler.setInputAction((click: any) => {
      cctvBillboardEntity = viewer.scene.pick(click.position);
      if (Cesium.defined(cctvBillboardEntity) && (cctvBillboardEntity.id._id.indexOf(CesiumNaming.BILLBOARD_ENTITY_CCTV) != -1)) {
        let position2D = Cesium.SceneTransforms.wgs84ToWindowCoordinates(viewer.scene, cctvBillboardEntity.primitive.position);
        // div너비만큼 포지션에서 빼서 x,y 값 적용
        // let x = (position2D.x - 90).toString();
        // let y = (position2D.y - 370).toString();
        let x = (position2D.x - 90).toString();
        let y = (position2D.y - 370).toString();
        let cctvComponentData = CctvComponentData.cctvComponentData(true, x, y, cctvBillboardEntity.id.cctvName, cctvBillboardEntity.id.cctvUrl);
        cctvComponentData.entity = cctvBillboardEntity;
        this.dataShareService.changeCctvComponentData(cctvComponentData);
      }
    }, Cesium.ScreenSpaceEventType.LEFT_CLICK);

    return eventHandler;
  }

  closeCctvBillboard(viewer: any) {
    this.cesiumEntityService.removeEntitiesById(viewer, CesiumNaming.BILLBOARD_ENTITY_CCTV);
  }

  // TODO: 소스 정리필요 / 카메라 무브 엔드시 이벤트 수정 필요
  addCctvEventHandler(viewer: any) {
    let eventHandler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
    let cameraMoveEndHandler:any = undefined;
    let leftDown = false;

    eventHandler.setInputAction((click: any) => {
      leftDown = true;
    }, Cesium.ScreenSpaceEventType.LEFT_DOWN);

    eventHandler.setInputAction((click: any) => {
      leftDown = false;
    }, Cesium.ScreenSpaceEventType.LEFT_UP);

    eventHandler.setInputAction((click: any) => {
      // @ts-ignore
      let cctvComponentData = this.dataShareService.currentMessage.source._value;
      let cctvBillboardEntity = cctvComponentData.entity;

      if(leftDown && cctvComponentData.isComponentActive) {
        let position2D = Cesium.SceneTransforms.wgs84ToWindowCoordinates(viewer.scene, cctvBillboardEntity.primitive.position);
        let x = (position2D.x - 90).toString();
        let y = (position2D.y - 370).toString();
        let newCctvComponentData = CctvComponentData.cctvComponentData(true, x, y, cctvBillboardEntity.id.cctvName, cctvBillboardEntity.id.cctvUrl);
        newCctvComponentData.entity = cctvBillboardEntity;
        this.dataShareService.changeCctvComponentData(newCctvComponentData);
      }
    }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);

    eventHandler.setInputAction((click: any) => {
      if(!leftDown) {
        // @ts-ignore
        let cctvComponentData = this.dataShareService.currentMessage.source._value;
        let cctvBillboardEntity = cctvComponentData.entity;

        if (cctvComponentData.isComponentActive) {
          let position2D = Cesium.SceneTransforms.wgs84ToWindowCoordinates(viewer.scene, cctvBillboardEntity.primitive.position);
          let x = (position2D.x - 90).toString();
          let y = (position2D.y - 370).toString();
          let newCctvComponentData = CctvComponentData.cctvComponentData(true, x, y, cctvBillboardEntity.id.cctvName, cctvBillboardEntity.id.cctvUrl);
          newCctvComponentData.entity = cctvBillboardEntity;
          this.dataShareService.changeCctvComponentData(newCctvComponentData);
        }
      }
    }, Cesium.ScreenSpaceEventType.WHEEL);

    // moveEnd event
    cameraMoveEndHandler = viewer.camera.moveEnd.addEventListener(() => {
      // @ts-ignore
      let cctvComponentData = this.dataShareService.currentMessage.source._value;
      let cctvBillboardEntity = cctvComponentData.entity;

      let position2D = Cesium.SceneTransforms.wgs84ToWindowCoordinates(viewer.scene, cctvBillboardEntity.primitive.position);
      let x = (position2D.x - 90).toString();
      let y = (position2D.y - 370).toString();
      let newCctvComponentData = CctvComponentData.cctvComponentData(true, x, y, cctvBillboardEntity.id.cctvName, cctvBillboardEntity.id.cctvUrl);
      newCctvComponentData.entity = cctvBillboardEntity;
      this.dataShareService.changeCctvComponentData(newCctvComponentData);
    });

    return {eventHandler, cameraMoveEndHandler};
  }

  removeCctvEventHandler(handler: any) {
    handler.destroy();
  }

  removeCctvCameraHandler(removeEvent: any) {
    removeEvent();
  }
}

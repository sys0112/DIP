import {Injectable} from '@angular/core';

declare const Cesium: any;
import * as Turf from '@turf/helpers';
import * as TurfArea from '@turf/area';

import {CesiumColor} from "../../common/cesium-color";
import {CesiumNaming} from "../../common/cesium-naming";
import {CesiumEntityService} from "./cesium-entity.service";

@Injectable({
  providedIn: 'root'
})
export class CesiumMeasurementService {

  constructor(private cesiumEntityService: CesiumEntityService) { }

  /** 참조 소스
   * https://sandcastle.cesium.com/?src=Drawing%20on%20Terrain.html
   * **/
  startDistanceMeasurement(viewer: any) {
    let activeShapePoints: any = [];
    let activeShape: any;
    let floatingPoint: any;

    let label: any;
    let firstPosition: any;
    let totalDistance = 0.0;

    let drawingType = 'polyline';

    let handler = new Cesium.ScreenSpaceEventHandler(viewer.canvas);

    handler.setInputAction((click: any) => {
      // const earthPosition_ = viewer.scene.pickPosition(click.position);
      const earthPosition = viewer.camera.pickEllipsoid(click.position, viewer.scene.globe.ellipsoid);
      console.log(earthPosition);
      if (Cesium.defined(earthPosition)) {
        if (activeShapePoints.length === 0) {
          firstPosition = viewer.camera.pickEllipsoid(click.position, viewer.scene.globe.ellipsoid);
          floatingPoint = this.createPoint(viewer, earthPosition, CesiumNaming.MESUREMENT_ENTITY_DISTANCE);
          activeShapePoints.push(earthPosition);
          const dynamicPositions = new Cesium.CallbackProperty(() => {
            return activeShapePoints;
          }, false);
          activeShape = this.drawPolyline(viewer, dynamicPositions, CesiumNaming.MESUREMENT_ENTITY_DISTANCE);
          label = this.createLabel(viewer, earthPosition, drawingType, CesiumNaming.MESUREMENT_ENTITY_DISTANCE);
        }
        activeShapePoints.push(earthPosition);
        this.createPoint(viewer, earthPosition, CesiumNaming.MESUREMENT_ENTITY_DISTANCE);
        const degree = (Cesium.Cartesian3.distance(firstPosition, earthPosition) / 1000 + totalDistance).toFixed(3);
        firstPosition = earthPosition;
        totalDistance = parseFloat(degree);
      }
    }, Cesium.ScreenSpaceEventType.LEFT_CLICK);

    handler.setInputAction( (movement: any) => {
      if (Cesium.defined(floatingPoint)) {
        // const newPosition_ = viewer.scene.pickPosition(movement.endPosition);
        const newPosition = viewer.camera.pickEllipsoid(movement.endPosition, viewer.scene.globe.ellipsoid);
        if (Cesium.defined(newPosition)) {
          floatingPoint.position.setValue(newPosition);
          activeShapePoints.pop();
          activeShapePoints.push(newPosition);
        }
        const degree = (Cesium.Cartesian3.distance(firstPosition, newPosition) / 1000 + totalDistance).toFixed(3);
        this.updateLabel(label, drawingType, degree);
      }
    }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);

    handler.setInputAction((click: any) => {
      activeShapePoints.pop();

      this.drawPolyline(viewer, activeShapePoints, CesiumNaming.MESUREMENT_ENTITY_DISTANCE);

      viewer.entities.remove(floatingPoint);
      viewer.entities.remove(activeShape);
      floatingPoint = undefined;
      activeShape = undefined;
      activeShapePoints = [];

      // @ts-ignore
      // handler = handler && handler.destroy();

    }, Cesium.ScreenSpaceEventType.RIGHT_CLICK);

    return handler;
  }

  startAreaMeasurement(viewer: any) {
    let activeShapePoints: any = [];
    let activeShape: any;
    let floatingPoint: any;

    let label: any;
    let firstPosition: any;

    let drawingType = 'polygon';

    let handler = new Cesium.ScreenSpaceEventHandler(viewer.canvas);
    handler.setInputAction((click: any) => {
      // const earthPosition_ = viewer.scene.pickPosition(click.position);
      const earthPosition = viewer.camera.pickEllipsoid(click.position, viewer.scene.globe.ellipsoid);
      console.log(earthPosition);
      if (Cesium.defined(earthPosition)) {
        if (activeShapePoints.length === 0) {
          firstPosition = viewer.camera.pickEllipsoid(click.position, viewer.scene.globe.ellipsoid);
          floatingPoint = this.createPoint(viewer, earthPosition, CesiumNaming.MESUREMENT_ENTITY_AREA);
          activeShapePoints.push(earthPosition);
          const dynamicPositions = new Cesium.CallbackProperty(() => {
            return new Cesium.PolygonHierarchy(activeShapePoints);
          }, false);
          activeShape = this.drawPolygon(viewer, dynamicPositions, CesiumNaming.MESUREMENT_ENTITY_AREA);
          label = this.createLabel(viewer, earthPosition, drawingType, CesiumNaming.MESUREMENT_ENTITY_AREA);
        }
        activeShapePoints.push(earthPosition);
        this.createPoint(viewer, earthPosition, CesiumNaming.MESUREMENT_ENTITY_AREA);

        if(activeShapePoints.length > 3) {
          const area = (this.calculatorPolygonArea(activeShapePoints) / 1000000).toFixed(3);
          this.updateLabel(label, drawingType, area);
        }
        else {
          this.updateLabel(label, drawingType, 0);
        }
      }
    }, Cesium.ScreenSpaceEventType.LEFT_CLICK);

    handler.setInputAction( (movement: any) => {
      if (Cesium.defined(floatingPoint)) {
        // const newPosition_ = viewer.scene.pickPosition(movement.endPosition);
        const newPosition = viewer.camera.pickEllipsoid(movement.endPosition, viewer.scene.globe.ellipsoid);
        if (Cesium.defined(newPosition)) {
          floatingPoint.position.setValue(newPosition);
          activeShapePoints.pop();
          activeShapePoints.push(newPosition);
        }
        if(activeShapePoints.length > 2) {
          const area = (this.calculatorPolygonArea(activeShapePoints) / 1000000).toFixed(3);
          this.updateLabel(label, drawingType, area);
        }
        else {
          this.updateLabel(label, drawingType, 0);
        }
      }
    }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);

    handler.setInputAction((click: any) => {
      activeShapePoints.pop();

      this.drawPolygon(viewer, activeShapePoints, CesiumNaming.MESUREMENT_ENTITY_AREA);

      viewer.entities.remove(floatingPoint);
      viewer.entities.remove(activeShape);
      floatingPoint = undefined;
      activeShape = undefined;
      activeShapePoints = [];

      // @ts-ignore
      // handler = handler && handler.destroy();

    }, Cesium.ScreenSpaceEventType.RIGHT_CLICK);

    return handler
  }

  startHeightMeasurement(viewer: any) {

    let drawingType = 'point';

    let handler = new Cesium.ScreenSpaceEventHandler(viewer.canvas);
    handler.setInputAction((click: any) => {

      const earthPosition = viewer.camera.pickEllipsoid(click.position, viewer.scene.globe.ellipsoid);
      let clickCartographic = Cesium.Ellipsoid.WGS84.cartesianToCartographic(earthPosition);
      let height = viewer.scene.globe.getHeight(Cesium.Cartographic.fromDegrees(Cesium.Math.toDegrees(clickCartographic.longitude), Cesium.Math.toDegrees(clickCartographic.latitude))).toFixed(3);

      let label = this.createLabel(viewer, earthPosition, drawingType, CesiumNaming.MESUREMENT_ENTITY_HEIGHT);
      this.updateLabel(label, drawingType, height);

      // @ts-ignore
      // handler = handler && handler.destroy();

    }, Cesium.ScreenSpaceEventType.LEFT_CLICK);

    return handler;
  }

  clearMeasurement(viewer: any) {
    this.cesiumEntityService.removeEntitiesById(viewer, CesiumNaming.MESUREMENT_ENTITY_DISTANCE);
    this.cesiumEntityService.removeEntitiesById(viewer, CesiumNaming.MESUREMENT_ENTITY_HEIGHT);
    this.cesiumEntityService.removeEntitiesById(viewer, CesiumNaming.MESUREMENT_ENTITY_AREA);
  }

  private createLabel(viewer: any, worldPosition: any, type:string, idType:string) {

    let text = '';

    if(type == 'polyline') text = "거리 : 0(km)";
    else if(type == 'polygon') text = "면적 : 0(km2)";
    else if(type == 'point') text = "표고 : 0(km)";

    return  viewer.entities.add({
      label: {
        show: true,
        showBackground: true,
        font: "16px monospace bold",
        horizontalOrigin: Cesium.HorizontalOrigin.LEFT,
        verticalOrigin: Cesium.VerticalOrigin.TOP,
        pixelOffset: new Cesium.Cartesian2(5, -5),
        text: text,
      },
      position: worldPosition,
      id : idType + CesiumNaming.UUID()
    });
  }

  private updateLabel(label: any, type:string, value:any) {
    if(type == 'polyline') label.label.text = `거리 : ${value}(km)`;
    else if(type == 'polygon') label.label.text = `면적 : ${value}(km2)`;
    else if(type == 'point') label.label.text = `표고 : ${value}(km)`;
  }

  private createPoint(viewer: any, worldPosition: any, idType:string) {
    const point = viewer.entities.add({
      position: worldPosition,
      point: {
        color: Cesium.Color.WHITE,
        pixelSize: 5,
        heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
      },
      id : idType + CesiumNaming.UUID()
    });

    return point;
  }

  private drawPolyline(viewer: any, positionData: any, idType: string) {

    return viewer.entities.add({
      polyline: {
        positions: positionData,
        clampToGround: true,
        width: 3,
      },
      id : idType + CesiumNaming.UUID()
    });
  }

  private drawPolygon(viewer: any, positionData: any, idType: string) {

    return viewer.entities.add({
      polygon: {
        hierarchy: positionData,
        material: new Cesium.ColorMaterialProperty(
          Cesium.Color.WHITE.withAlpha(0.7)
        ),
        heightReference: Cesium.HeightReference.CLAMP_TO_GROUND
      },
      id : idType + CesiumNaming.UUID()
    });
  }

  private calculatorPolygonArea(polygonPositionData: []) {
    let coordinates = new Array();
    polygonPositionData.forEach( (value: any, index, array) => {
      let clickCartographic = Cesium.Ellipsoid.WGS84.cartesianToCartographic(value);
      let xyObject = [Cesium.Math.toDegrees(clickCartographic.longitude), Cesium.Math.toDegrees(clickCartographic.latitude)];
      coordinates.push(xyObject);
    });

    coordinates.push(coordinates[0]);
    let polygon = Turf.polygon([coordinates]);
    let polygonArea = TurfArea.default(polygon);

    return polygonArea;
  }

  /**
   * 개인 개발 코드
   */
  startDistanceMeasurementTest(viewer: any) {

    console.log("측정 기능 시작");

    let handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
    handler.setInputAction((click: any) => {

      const cartesian = viewer.camera.pickEllipsoid(click.position, viewer.scene.globe.ellipsoid);
      let clickCartographic = Cesium.Ellipsoid.WGS84.cartesianToCartographic(cartesian);
      let lineArray = new Array();
      let x = Cesium.Math.toDegrees(clickCartographic.longitude);
      let y = Cesium.Math.toDegrees(clickCartographic.latitude);

      lineArray.push(x);
      lineArray.push(y);
      lineArray.push(x);
      lineArray.push(y);

      let linePosition = Cesium.Cartesian3.fromDegreesArray(lineArray);

      let label = viewer.entities.add({
        label: {
          show: true,
          showBackground: true,
          font: "16px monospace bold",
          horizontalOrigin: Cesium.HorizontalOrigin.LEFT,
          verticalOrigin: Cesium.VerticalOrigin.TOP,
          pixelOffset: new Cesium.Cartesian2(5, -5),
          text: `거리 : 0 KM`,
        },
        position: cartesian,
      });

      let polyline = viewer.entities.add({
        polyline: {
          positions: linePosition,
          width: 5,
          material: CesiumColor.ORANGE,
          show: true
        },
      });

      handler.setInputAction((movement: any) => {

        linePosition[1] = viewer.camera.pickEllipsoid(movement.endPosition, viewer.scene.globe.ellipsoid);
        const degree = (Cesium.Cartesian3.distance(linePosition[0], linePosition[1]) / 1000).toFixed(3);

        polyline.polyline.positions = linePosition;

        handler.setInputAction((click: any) => {

          // @ts-ignore
          handler = handler && handler.destroy();
          console.log("측정 기능 종료");

        }, Cesium.ScreenSpaceEventType.RIGHT_CLICK);
      }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);
    }, Cesium.ScreenSpaceEventType.RIGHT_CLICK);
  }
}

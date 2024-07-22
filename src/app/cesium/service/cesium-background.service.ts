import {Injectable} from '@angular/core';
import {GeoResource} from "../../common/geo-resource";
declare const Cesium: any;
import {CesiumColor} from "../../common/cesium-color";
import {CesiumNaming} from "../../common/cesium-naming";
import {CesiumEntityService} from "./cesium-entity.service";
import {CctvComponentData} from "../../interface/cctv.interface";

@Injectable({
  providedIn: 'root'
})
export class CesiumBackgroundService {

  backgroundSeoulArea: any;
  backgroundSeoulAreaLabel: any;
  backgroundSeoulAreaH: any;
  backgroundSeoulAreaLabelH: any;
  backgroundSeoulAreaM: any;
  backgroundSeoulAreaLabelM: any;
  backgroundSihungArea: any;
  backgroundSihungAreaLabel: any;

  backgroundSeoulRoad: any;
  backgroundSeoulRoadLabel: any;
  backgroundSihungRoad: any;
  backgroundSihungRoadLabel: any;

  backgroundSeoulRiver: any;
  backgroundSihungRiver: any;
  flag  = false;
  // backgroundCameraEventHandler: Cesium.Event.RemoveCallback;

  constructor(private cesiumEntityService: CesiumEntityService) {
    this.backgroundSeoulArea  = new Cesium.GeoJsonDataSource('backgroundSeoulArea');
    this.backgroundSeoulAreaLabel = new Cesium.GeoJsonDataSource('backgroundSeoulLabel');
    setTimeout(() => {
      this.flag = true;
    },5000)
  }


  loadArea2(viewer: any) {
    this.backgroundSeoulAreaH  = new Cesium.GeoJsonDataSource('backgroundSeoulAreaH');
    this.backgroundSeoulAreaLabelH = new Cesium.GeoJsonDataSource('backgroundSeoulLabelH');
    this.backgroundSeoulAreaM  = new Cesium.GeoJsonDataSource('backgroundSeoulAreaM');
    this.backgroundSeoulAreaLabelM = new Cesium.GeoJsonDataSource('backgroundSeoulLabelM');

    this.backgroundSeoulAreaH = this.loadPolygon(viewer, this.backgroundSeoulAreaH, GeoResource.SEOUL_SIDO_POLYGON, CesiumColor.WHITE_ALPHA, CesiumColor.WHITE, 2,true, CesiumNaming.STYLE_ENTITY_SGG);
    this.backgroundSeoulAreaLabelH = this.loadLabel(viewer, this.backgroundSeoulAreaLabelH, GeoResource.SEOUL_SIDO_LABEL, CesiumColor.WHITE, CesiumNaming.STYLE_ENTITY_SGG, true,
      new Cesium.DistanceDisplayCondition(70000, 500000));
    this.backgroundSeoulAreaM = this.loadPolygon(viewer, this.backgroundSeoulAreaM, GeoResource.SEOUL_SGG_POLYGON, CesiumColor.WHITE_ALPHA, CesiumColor.WHITE, 2, false, CesiumNaming.STYLE_ENTITY_EMD);
    this.backgroundSeoulAreaLabelM = this.loadLabel(viewer, this.backgroundSeoulAreaLabelM, GeoResource.SEOUL_SGG_LABEL, CesiumColor.WHITE, CesiumNaming.STYLE_ENTITY_EMD, false,
      new Cesium.DistanceDisplayCondition(1000, 100000));
    this.cesiumEntityService.showEntitiesById(viewer, CesiumNaming.STYLE_ENTITY_EMD, false);
  }



  loadArea(viewer: any, viewLevel:AreaViewerLevel) {
    this.clearArea(viewer);
    if(viewLevel == AreaViewerLevel.HIGH) { // 시 Level
      this.backgroundSeoulArea = this.loadPolygon(viewer, this.backgroundSeoulArea, GeoResource.SEOUL_SIDO_POLYGON, CesiumColor.WHITE_ALPHA, CesiumColor.WHITE, 2);
      this.backgroundSeoulAreaLabel = this.loadLabel(viewer, this.backgroundSeoulAreaLabel, GeoResource.SEOUL_SIDO_LABEL, CesiumColor.WHITE, CesiumNaming.STYLE_ENTITY_AREA);
      this.backgroundSihungArea = this.loadPolygon(viewer, this.backgroundSihungArea, GeoResource.SIHUNG_SGG_POLYGON, CesiumColor.WHITE_ALPHA, CesiumColor.WHITE, 2);
      this.backgroundSihungAreaLabel = this.loadLabel(viewer, this.backgroundSihungAreaLabel, GeoResource.SIHUNG_SGG_LABEL, CesiumColor.WHITE, CesiumNaming.STYLE_ENTITY_AREA);
    }
    else if(viewLevel == AreaViewerLevel.MIDDLE) { // 구 Level
      this.backgroundSeoulArea = this.loadPolygon(viewer, this.backgroundSeoulArea, GeoResource.SEOUL_SGG_POLYGON, CesiumColor.WHITE_ALPHA, CesiumColor.WHITE, 2);
      this.backgroundSeoulAreaLabel = this.loadLabel(viewer, this.backgroundSeoulAreaLabel, GeoResource.SEOUL_SGG_LABEL, CesiumColor.WHITE, CesiumNaming.STYLE_ENTITY_AREA);
      this.backgroundSihungArea = this.loadPolygon(viewer, this.backgroundSihungArea, GeoResource.SIHUNG_SGG_POLYGON, CesiumColor.WHITE_ALPHA, CesiumColor.WHITE, 2);
      this.backgroundSihungAreaLabel = this.loadLabel(viewer, this.backgroundSihungAreaLabel, GeoResource.SIHUNG_SGG_LABEL, CesiumColor.WHITE, CesiumNaming.STYLE_ENTITY_AREA);
    }
    // AreaViewerLevel.LOW
    else {  // 동 Level
      this.backgroundSeoulArea = this.loadPolygon(viewer, this.backgroundSeoulArea, GeoResource.SONGPA_UMD_POLYGON, CesiumColor.WHITE_ALPHA, CesiumColor.WHITE, 2);
      this.backgroundSeoulAreaLabel = this.loadLabel(viewer, this.backgroundSeoulAreaLabel, GeoResource.SONGPA_UMD_LABEL, CesiumColor.WHITE, CesiumNaming.STYLE_ENTITY_AREA);
      this.backgroundSihungArea = this.loadPolygon(viewer, this.backgroundSihungArea, GeoResource.SIHUNG_UMD_POLYGON, CesiumColor.WHITE_ALPHA, CesiumColor.WHITE, 2);
      this.backgroundSihungAreaLabel = this.loadLabel(viewer, this.backgroundSihungAreaLabel, GeoResource.SIHUNG_UMD_LABEL, CesiumColor.WHITE, CesiumNaming.STYLE_ENTITY_AREA);
    }
  }

  loadRoad(viewer: any,  viewLevel:AreaViewerLevel) {
    this.clearRoad(viewer);
    // this.backgroundSeoulRoad = this.loadPolygon(viewer, this.backgroundSeoulRoad, GeoResource.SEOUL_ROAD_POLYLINE, CesiumColor.YELLOW_ALPHA, CesiumColor.YELLOW_ALPHA, 5);
    // this.backgroundSihungRoad = this.loadPolygon(viewer, this.backgroundSihungRoad, GeoResource.SIHUNG_ROAD_POLYLINE, CesiumColor.YELLOW_ALPHA, CesiumColor.YELLOW_ALPHA, 5);

    // 일단은 도로 layer 정보도 올려둠
    if(viewLevel == AreaViewerLevel.HIGH) {
      this.backgroundSeoulRoadLabel = this.loadLabel(viewer, this.backgroundSeoulRoadLabel, GeoResource.SEOUL_ROAD_LABEL, CesiumColor.WHITE, CesiumNaming.STYLE_ENTITY_ROAD);
      this.backgroundSihungRoadLabel = this.loadLabel(viewer, this.backgroundSihungRoadLabel, GeoResource.SIHUNG_ROAD_LABEL, CesiumColor.WHITE, CesiumNaming.STYLE_ENTITY_ROAD);
    }
  }

  loadRiver(viewer: any) {
    this.clearRiver(viewer);
    this.backgroundSeoulRiver = this.loadPolygon(viewer, this.backgroundSeoulRiver, GeoResource.SEOUL_RIVER_LABEL, CesiumColor.BLUE_ALPHA, CesiumColor.BLUE, 5);
    this.backgroundSihungRiver = this.loadPolygon(viewer, this.backgroundSihungRiver, GeoResource.SIHUNG_RIVER_LABEL, CesiumColor.BLUE_ALPHA, CesiumColor.BLUE, 5);
  }

  clearAll(viewer: any) {
    this.clearArea(viewer);
    this.clearRoad(viewer);
    this.clearRiver(viewer);
  }

  clearArea(viewer: any) {
    viewer.dataSources.remove(this.backgroundSeoulArea, false);
    viewer.dataSources.remove(this.backgroundSeoulAreaLabel, false);
    viewer.dataSources.remove(this.backgroundSihungArea, false);
    viewer.dataSources.remove(this.backgroundSihungAreaLabel, false);
    this.cesiumEntityService.removeEntitiesById(viewer, CesiumNaming.STYLE_ENTITY_AREA);
  }

  allHideArea(viewer: any) {
    if(this.flag === false) {
      return;
    }

    this.backgroundSeoulAreaH.show = false;
    this.backgroundSeoulAreaLabelH.show = false;
    this.backgroundSeoulAreaM.show = false;
    this.backgroundSeoulAreaLabelM.show = false;
    this.cesiumEntityService.showEntitiesById(viewer, CesiumNaming.STYLE_ENTITY_SGG, false);
    this.cesiumEntityService.showEntitiesById(viewer, CesiumNaming.STYLE_ENTITY_EMD, false);
  }

  showArea(viewer: any, areaLevel: AreaViewerLevel) {
    if(this.flag === false) {
      return;
    }
    if (areaLevel === AreaViewerLevel.HIGH) {

      this.backgroundSeoulAreaH.show = true;
      this.backgroundSeoulAreaLabelH.show = true;
      this.backgroundSeoulAreaM.show = false;
      this.backgroundSeoulAreaLabelM.show = false;
      this.cesiumEntityService.showEntitiesById(viewer, CesiumNaming.STYLE_ENTITY_SGG, true);
      this.cesiumEntityService.showEntitiesById(viewer, CesiumNaming.STYLE_ENTITY_EMD, false);
    } else {

      this.backgroundSeoulAreaH.show = false;
      this.backgroundSeoulAreaLabelH.show = false;
      this.backgroundSeoulAreaM.show = true;
      this.backgroundSeoulAreaLabelM.show = true;
      this.cesiumEntityService.showEntitiesById(viewer, CesiumNaming.STYLE_ENTITY_SGG, false);
      this.cesiumEntityService.showEntitiesById(viewer, CesiumNaming.STYLE_ENTITY_EMD, true);
    }

  }


  clearRoad(viewer: any) {
    // viewer.dataSources.remove(this.backgroundSeoulRoad);
    viewer.dataSources.remove(this.backgroundSeoulRoadLabel);
    // viewer.dataSources.remove(this.backgroundSihungRoad);
    viewer.dataSources.remove(this.backgroundSihungRoadLabel);
    this.cesiumEntityService.removeEntitiesById(viewer, CesiumNaming.STYLE_ENTITY_ROAD);
  }

  clearRiver(viewer: any) {
    viewer.dataSources.remove(this.backgroundSeoulRiver);
    viewer.dataSources.remove(this.backgroundSihungRiver);
  }

  loadPolygon(viewer: any, geoData: any, fileName: string, fillColor: any, strokeColor: any, strokeWidth: number, visible?: boolean, labelEnum?: string) {
    if (!geoData) {
      console.error('Invalid geoData object');
      return;
    }
    if(!labelEnum) {
      debugger;
      labelEnum = CesiumNaming.STYLE_ENTITY_AREA;
    }
    geoData.load(fileName, {
      fill: fillColor,
      stroke: strokeColor,
      strokeWidth: strokeWidth,
      clampToGround : true
    }).then((dataSource:any) => {
      dataSource.show = visible;
      viewer.dataSources.add(dataSource);
      const entities = dataSource.entities.values;
      for (let i = 0; i < entities.length; i++) {
        const entity = entities[i];
        const polygon = entity.polygon;

        if (polygon) {
          const hierarchy = polygon.hierarchy.getValue();
          const positions = hierarchy.positions;
          const material = new Cesium.PolylineOutlineMaterialProperty({
            color: strokeColor,
            outlineWidth: strokeWidth,
            outlineColor: Cesium.Color.BLACK,
          });

          viewer.entities.add({
            id: labelEnum + CesiumNaming.UUID(),
            show: visible,
            polyline: {
              positions: positions,
              material: material,
              width: strokeWidth,
              clampToGround: true,
            },
          });
        }
      }
      console.log(dataSource);
    });

    return geoData;
  }

  loadLabel(viewer: any,  geoData: any, fileName: string, fillColor: any, idNaming: string, visible?: boolean, distance?: number) {
    if (!geoData) {
      console.error('Invalid geoData object');
      return;
    }
    geoData.load(fileName).then((dataSource: any) => {
      let entities = dataSource.entities.values;
      for (let i = 0; i < entities.length; i++) {
        viewer.entities.add({
          id: idNaming + CesiumNaming.UUID(),
          show: visible,
          position: dataSource.entities.values[i].position,
          label: {
            text: dataSource.entities.values[i].properties.NM,
            font: "17px Pretendard Bold",
            fillColor: Cesium.Color.BLACK,
            outlineColor: Cesium.Color.BLACK,
            outlineWidth: 1,
            distanceDisplayCondition: distance,
            zIndex: 9999,
          },
        });
      }
    });

    return geoData;
  }

  cameraEventHandler(viewer: any) {
    const backgroundCameraEventHandler = viewer.camera.moveEnd.addEventListener(() => {
    // @ts-ignore
    let cctvComponentData = this.dataShareService.currentMessage.source._value;
    let cctvBillboardEntity = cctvComponentData.entity;

    let position2D = Cesium.SceneTransforms.wgs84ToWindowCoordinates(viewer.scene, cctvBillboardEntity.primitive.position);
    let x = (position2D.x - 90).toString();
    let y = (position2D.y - 370).toString();
    let newCctvComponentData = CctvComponentData.cctvComponentData(true, x, y, cctvBillboardEntity.id.cctvName, cctvBillboardEntity.id.cctvUrl);
    newCctvComponentData.entity = cctvBillboardEntity;
    // this.dataShareService.changeCctvComponentData(newCctvComponentData);
    });
  }

}

export enum AreaViewerLevel {
    HIGH, MIDDLE, LOW
}

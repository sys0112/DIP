import { Injectable } from '@angular/core';
import {Entity, Primitive, Viewer} from 'cesium';

export class Entitiy {
  constructor(private viewer: Viewer, private entitiy: Entity) {
  }
  remove(): void{
    const pointer: any = this.entitiy;
    if (pointer === undefined) {
      return;
    }
    this.viewer.entities.remove(pointer);
  }
}

export interface ViewerWrap {
  pointAndLabel: Array<Entitiy>;
  effectCircle: Array<Entitiy>;
  coronaBillboard: Array<Entitiy>;
}

declare const Cesium: any;

@Injectable({
  providedIn: 'root'
})
export class ViewerService {
  viewer?: any;
  realTimePos = "";
  layers: Array<any> = [
    {
    url: 'http://1.221.237.242:38080/geoserver/wms',
    layerKorName: '읍면동',
    layerName: 'dsms:national_emd',
    index: -1
  },
    {
    url: 'http://127.0.0.1:28080/geoserver/wms',
    layerKorName: '경계 3km 버퍼',
    layerName: 'sdt:Boundary_3km_Buffer',
    index: -1
  },
    {
    url: 'http://127.0.0.1:28080/geoserver/wms',
    layerKorName: '불 골든시간',
    layerName: 'sdt:Fire_GoldenHour',
    index: -1
  },
    {
    url: 'http://127.0.0.1:28080/geoserver/wms',
    layerKorName: '병원 골든시간',
    layerName: 'sdt:Hospital_GoldenHour',
    index: -1
  },
    {
    url: 'http://127.0.0.1:28080/geoserver/wms',
    layerKorName: '기상청 관측지점',
    layerName: 'sdt:Weather_Point_4326_4',
    index: -1
  },
    {
    url: 'http://127.0.0.1:28080/geoserver/wms',
    layerKorName: '지진(1978~2019)',
    layerName: 'sdt:Earth_Quake_1978-2019',
    index: -1,
    legend: 'http://127.0.0.1:28080/geoserver/wms?REQUEST=GetLegendGraphic&VERSION=1.0.0&FORMAT=image/png&WIDTH=50&HEIGHT=20&LAYER=sdt:Earth_Quake_1978-2019'
  }
  ];
  cstEntitiyArr: ViewerWrap = {
    coronaBillboard: [],
    effectCircle: [],
    pointAndLabel: [],
  };

  constructor() { }

  renderLayer(index: number): void {
    const url = this.layers[index].url;
    const layerName = this.layers[index].layerName;
    this.addImageryProvider(url, layerName);
  }

  /**
   * 마우스를 따라 다니는 좌표 정보를 생성
   */
  showPosition(): void {
    const viewer = this.viewer;
    if (viewer === undefined) {
      return;
    }
    viewer.entities.add({
      id: 'mou',
      label: {
        // position : Cesium.Cartesian2.ZERO,
        backgroundColor: Cesium.Color.BLANCHEDALMOND,
        show: true,
      }
    });
    viewer.scene.canvas.addEventListener('mousemove', (e: any) => {
      const entity: any = viewer.entities.getById('mou');
      const ellipsoid = viewer.scene.globe.ellipsoid;
      /**
       * Mouse over the globe to see the cartographic position
       */
      const cartesian = viewer.camera.pickEllipsoid(new Cesium.Cartesian3(e.clientX, e.clientY), ellipsoid);
      if (cartesian) {
        const cartographic = ellipsoid.cartesianToCartographic(cartesian);
        const longitudeString = Cesium.Math.toDegrees(cartographic.longitude).toFixed(10);
        const latitudeString = Cesium.Math.toDegrees(cartographic.latitude).toFixed(10);
        entity.position = cartesian;
        entity.label.show = true;
        entity.label.font_style = 84;
        /**
         * //entity.position= Cesium.Cartesian2.ZERO;
         */
        entity.label.text = '(' + longitudeString + ', ' + latitudeString + ')';
        // this.realTimePos = longitudeString + ',' + latitudeString;
        // const result = entity.label.text; // we can reuse this
        // document.getElementById("demo").innerHTML = entity.label.text;
      } else {
        entity.label.show = false;
      }
    });
  }

  /**
   * Point Label 객체를 생성합니다
   * @param name
   * @param text
   * @param lon
   * @param lat
   */
  createPointAndLabel(name: string, text: string, lon: number, lat: number): any {
    if (this.viewer === undefined) {
      return;
    }
    const worldPosition = Cesium.Cartesian3.fromDegrees(lon, lat);
    const entity = this.viewer.entities.add({
      name,
      position: worldPosition,
      label: {
        text,
        font: "24px Helvetica",
        fillColor: Cesium.Color.CYANE,
        outlineColor: Cesium.Color.BLACK,
        outlineWidth: 2,
        style: Cesium.LabelStyle.FILL_AND_OUTLINE,
        pixelOffset:  new Cesium.Cartesian2(0, -30),
        scale: 0.6,
        showBackground: true,
        horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
        translucencyByDistance: new Cesium.NearFarScalar(
          1.5e1,
          1.0,
          3.0e4,
          0
        ),
        heightReference: Cesium.HeightReference.CLAMP_TO_GROUND
      },
      point: {
        show: true, // default
        color: Cesium.Color.SKYBLUE, // default: WHITE
        pixelSize: 10, // default: 1
        outlineColor: Cesium.Color.YELLOW, // default: BLACK
        outlineWidth: 3, // default: 0
        heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
        translucencyByDistance: new Cesium.NearFarScalar(
          1.5e1,
          1.0,
          1.5e4,
          0
        ),
      }
    });
    this.addPLEntitiy(entity);
    return entity;
  }

  /**
   * entitiy 객체를 추가합니다
   * @param entitiy
   */
  private addPLEntitiy(entitiy: Entity): void {
    const viewer: any = this.viewer;
    if (viewer === undefined) {
      return;
    }
    const enti: Entitiy = new Entitiy(viewer, entitiy);
    this.cstEntitiyArr?.pointAndLabel.push(enti);
  }

  createCoronaBillboard(lon: number, lat: number, type: number = 0): void {
    let image = "";
    if (type === 0) {
      image = "/img/infection-blue.png";
    } else if (type === 1) {
      image = "/img/infection-green.png";
    } else if (type === 2) {
      image = "/img/infection-red.png";
    }
    const entities = this.viewer.entities.add({
      position: Cesium.Cartesian3.fromDegrees(lon, lat),
      billboard: {
        image,
        scale: 0.5,
        heightReference : Cesium.HeightReference.CLAMP_TO_GROUND,
        translucencyByDistance: new Cesium.NearFarScalar(
          1.5e1,
          1.0,
          3.0e4,
          0
        ),
      },
    });
    this.addCBEntitiy(entities);
  }

  createCoronaBillboardLabel(text: string, lon: number, lat: number, type: number = 0): void {
    let image = "";
    let color = new Cesium.Color();
    if (type === 0) {
      image = "/img/infection-blue.png";
      color = Cesium.Color.fromCssColorString('#396CB0');
    } else if (type === 1) {
      image = "/img/infection-green.png";
      color = Cesium.Color.fromCssColorString('#A3CE33');
    } else if (type === 2) {
      image = "/img/infection-red.png";
      color = Cesium.Color.fromCssColorString('#ED3C43');
    }
    const entities = this.viewer.entities.add({
      position: Cesium.Cartesian3.fromDegrees(lon, lat),
      billboard: {
        position: Cesium.Cartesian3.fromDegrees(lon, lat),
        image,
        scale: 0.5,
        heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
        translucencyByDistance: new Cesium.NearFarScalar(
          1.5e1,
          1.0,
          3.0e4,
          0
        ),
      },
      label: {
        text,
        font: "24px Helvetica",
        fillColor: Cesium.Color.WHITE,
        outlineColor: Cesium.Color.BLACK,
        outlineWidth: 2,
        style: Cesium.LabelStyle.FILL_AND_OUTLINE,
        pixelOffset: new Cesium.Cartesian2(0, -25),
        backgroundPadding: new Cesium.Cartesian2(5, 5),
        scale: 0.6,
        showBackground: true,
        backgroundColor: color,
        horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
        translucencyByDistance: new Cesium.NearFarScalar(
          1.5e1,
          1.0,
          3.0e4,
          0
        ),
        heightReference: Cesium.HeightReference.CLAMP_TO_GROUND
      }
    });
    this.addCBEntitiy(entities);
  }

  /**
   * entitiy 객체를 추가합니다
   * @param entitiy
   */
  private addCBEntitiy(entitiy: Entity): void {
    const viewer: any = this.viewer;
    if (viewer === undefined) {
      return;
    }
    const enti: Entitiy = new Entitiy(viewer, entitiy);
    this.cstEntitiyArr?.coronaBillboard.push(enti);
  }

  /**
   * 화면의 모든 엔터티를 제거합니다
   */
  emptyAllEntity(): void {
    this.emptyCBEntitiy();
    this.emptyECEntitiy();
    this.emptyPLEntitiy();
  }

  /**
   * 포인트와 라벨로 이루어진 객체를 비웁니다
   */
  emptyPLEntitiy(): void {
    if (this.viewer === undefined) {
      return;
    }
    this.cstEntitiyArr.pointAndLabel.forEach(p => p.remove());
  }

  /**
   * 코로나 아이콘 객체를 비웁니다
   */
  emptyCBEntitiy(): void {
    if (this.viewer === undefined) {
      return;
    }
    this.cstEntitiyArr.coronaBillboard.forEach(p => p.remove());
  }

  /**
   * Effect Circle 객체를 비웁니다
   */
  emptyECEntitiy(): void {
    if (this.viewer === undefined) {
      return;
    }
    this.cstEntitiyArr.effectCircle.forEach(p => p.remove());
  }

  /**
   * 특점 지점으로 이동합니다
   * @param lon 위도정보
   * @param lat 경도정보
   * @param height 높이정보
   */
  flyTo(lon: number, lat: number, height: number): void {
    if (this.viewer === undefined) {
      return;
    }
    this.viewer.camera.flyTo({
      destination : Cesium.Cartesian3.fromDegrees(lon, lat, height)
    });
  }


  /**
   * 해당 지점에서 뷰를 합니다
   * @param lon 위도정보
   * @param lat 경도정보
   * @param height 높이정보
   */
  setView(lon: number, lat: number, height: number): void {
    this.viewer.camera.setView({
      destination : Cesium.Cartesian3.fromDegrees(lon, lat, height)
    });
  }

  /**
   * imageryProvider 추가
   * @param {*} url
   * @param {*} layerName
   * @returns
   */
  addImageryProvider(url: string, layerName: string): any{
    if (this.viewer === undefined) {
      return;
    }
    //
    const imageryProvider = new Cesium.WebMapServiceImageryProvider({
      url,
      parameters: {
        format: 'image/png',
        transparent: true,
        tiled: true,
        enablePickFeatures : true
      },
      layers: layerName,
      maximumLevel: 12
    });
    this.viewer.imageryLayers.addImageryProvider(imageryProvider);
    const index = this.viewer.imageryLayers._layers.length - 1;
    this.viewer.imageryLayers._layers[index].show = true;

    return index;
  }

  genBlue(): any {
    const canvas = document.createElement("canvas");
    document.body.appendChild(canvas);
    canvas.width = 200;
    canvas.height = 200;
    const ctx: any = canvas.getContext('2d');

    const x = 100;
    const y = 100;
    const innerRadius = 140;
    const outerRadius = 0;
    const radius = 100;
    const gradient = ctx.createRadialGradient(x, y, innerRadius, x, y, outerRadius);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(1, 'rgba(0,0,255,0)');
    ctx.fillStyle = gradient;
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fill();
    return canvas.toDataURL("image/png", 1);
  }

  /**
   * Point 객체 생성, ellipse 기본 invisible
   * @param labelText 라벨 텍스트
   * @param lon 위도
   * @param lat 경도
   * @param alt 고도도	 * @param color
   * @returns {*}
   */
  addEffectCircle(lon: number, lat: number, colorType: number = 0, ellipseSize: number = 1000): void {
    const worldPosition = Cesium.Cartesian3.fromDegrees(lon, lat);
    let r1 = 0;
    let r2 = 0;
    // 노 파 빨
    let img = "/img/Red-XL.png";
    let color = '#FF0B0B';
    if (colorType === 0) {
      img = "/img/Red-XL.png";
      color = '#FF0B0B';
    } else if (colorType === 1) {
      img = "/img/Blue-XL.png";
      color = '#6699FF';
    } else if (colorType === 2) {
      img = "/img/Green-XL.png";
      color = '#92D050';
    }
    const cesiumColor = Cesium.Color.fromAlpha(Cesium.Color.fromCssColorString(color), 0.5);
    const pointColor = Cesium.Color.fromCssColorString(color);

    const pointEntitiy = this.viewer.entities.add({
      position: worldPosition,
      point: {
        color: pointColor,
        pixelSize: 10,
        outlineColor: Cesium.Color.YELLOW,
        outlineWidth: 2,
        disableDepthTestDistance: Number.POSITIVE_INFINITY,
        heightReference: Cesium.HeightReference.CLAMP_TO_GROUND
      },
      ellipse: {
        semiMinorAxis: new Cesium.CallbackProperty(() => {
          r1 = r1 + (ellipseSize / 100);
          if (r1 >= ellipseSize) {
            r1 = ellipseSize;
          }
          return r1;
        }, false),
        semiMajorAxis: new Cesium.CallbackProperty(() => {
          r2 = r2 + (ellipseSize / 100);
          if (r2 >= ellipseSize) {
            r2 = ellipseSize;
          }
          return r2;
        }, false),
        material: new Cesium.ImageMaterialProperty({
          image: this.genBlue(),
          repeat: new Cesium.Cartesian2(1.0, 1.0),
          transparent: true,
          // color: cesiumColor,
          color: Cesium.Color.WHITE.withAlpha(1),
        }),
        outline: true,
        outlineColor: cesiumColor,
        show: true,
        // height: 10 + 1,
        // extrudedHeight: 10,
        // extrudedHeightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
        heightReference: Cesium.HeightReference.CLAMP_TO_GROUND
      }
      // ,label: {
      //   text: labelText,
      //   scale : 0.5,
      //   font: "normal normal bolder 32px Helvetica",
      //   fillColor: Cesium.Color.WHITE,
      //   outlineColor: Cesium.Color.BLACK,
      //   pixelOffset: new Cesium.Cartesian2(0, -15),
      //   outlineWidth: 1,
      //   showBackground: true,
      //   heightReference : Cesium.HeightReference.CLAMP_TO_GROUND,
      //   style: Cesium.LabelStyle.FILL_AND_OUTLINE,
      //   distanceDisplayCondition : new Cesium.DistanceDisplayCondition(0.0, 2000),
      //   // scaleByDistance : new Cesium.NearFarScalar(500, 1.2, 1200, 0.0),
      //   // translucencyByDistance : new Cesium.NearFarScalar(1200, 1.0, 2000, 0.0),
      // }
    });
    this.cstEntitiyArr.effectCircle.push(pointEntitiy);
  }


}

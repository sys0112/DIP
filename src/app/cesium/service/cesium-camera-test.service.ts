import {Injectable} from '@angular/core';

declare const Cesium: any;

@Injectable({
  providedIn: 'root'
})
export class CesiumCameraTestService {

  constructor() {}

  getMapCenter(viewer: any, viewerHeight: any) {
    let windowPosition = new Cesium.Cartesian2(viewer.container.clientWidth / 2, viewer.container.clientHeight / 2);
    let pickRay = viewer.scene.camera.getPickRay(windowPosition);
    let pickPosition = viewer.scene.globe.pick(pickRay, viewer.scene);
    let pickPositionCartographic = viewer.scene.globe.ellipsoid.cartesianToCartographic(pickPosition);
    // console.log(pickPositionCartographic.longitude * (180/Math.PI));
    // console.log(pickPositionCartographic.latitude * (180/Math.PI));

    return Cesium.Cartesian3.fromDegrees(pickPositionCartographic.longitude * (180/Math.PI), pickPositionCartographic.latitude * (180/Math.PI), viewerHeight);
  }

  addCenterMarker(viewer:any, pos: any) {
    console.log("center pos : " + pos);
    console.log("rotation-b camera : ", viewer.camera.position, viewer.camera.positionCartographic, viewer.camera.heading, viewer.camera.pitch, viewer.camera.roll);

    viewer.entities.add({
      position: this.getMapCenter(viewer, 0),
      billboard: {
        image: '/assets/static/images/sns_kakaotalk.png',
        horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
        verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
      },
    });
  }


  getLocationInformation(viewer: any) {

    const entity = viewer.entities.add({
      label: {
        show: false,
        showBackground: true,
        font: "14px Pretendard Bold",
        horizontalOrigin: Cesium.HorizontalOrigin.LEFT,
        verticalOrigin: Cesium.VerticalOrigin.TOP,
        pixelOffset: new Cesium.Cartesian2(15, 0),
      },
    });

    // Mouse over the globe to see the cartographic position
    let handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
    handler.setInputAction( (movement: any) => {
      const cartesian = viewer.camera.pickEllipsoid(movement.endPosition, viewer.scene.globe.ellipsoid);
      if (cartesian) {
        const cartographic = Cesium.Cartographic.fromCartesian(cartesian);
        const longitudeString = Cesium.Math.toDegrees(cartographic.longitude).toFixed(2);
        const latitudeString = Cesium.Math.toDegrees(cartographic.latitude).toFixed(2);
        entity.position = cartesian;
        entity.label.show = true;
        entity.label.text =
          `Lon: ${`   ${longitudeString}`.slice(-7)}\u00B0` +
          `\nLat: ${`   ${latitudeString}`.slice(-7)}\u00B0` +
          `\n${viewer.camera.position}` +
          `\n${viewer.camera.positionCartographic}` +
          `\n${viewer.camera.heading}` +
          `\n${viewer.camera.pitch}` +
          `\n${viewer.camera.roll}`;
      } else {
        entity.label.show = false;
      }
    }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);

    // Zoom in to an area with mountains
    // viewer.camera.lookAtViewer(
    //   Cesium.Cartesian3.fromDegrees(-122.2058, 46.1955, 1000.0),
    //   new Cesium.Cartesian3(5000.0, 5000.0, 5000.0)
    // );
    // viewer.camera.lookAtTransform(Cesium.Matrix4.IDENTITY);

  }

}

import {Injectable} from '@angular/core';

declare const Cesium: any;
import {CesiumUtilService} from "./cesium-util.service";

@Injectable({
  providedIn: 'root'
})
export class CesiumCameraService {

  constructor(private cesiumUtilService:CesiumUtilService) {}

  setDefaultZoomAmount(viewer: any, amount: number) {
    viewer.camera.defaultZoomAmount = amount;
  }

  setDefaultFlyTo(viewer: any) {
    // ,36.63493,127.75666
    const defaultDestination:any = Cesium.Cartesian3.fromDegrees(127.75666, 36.67742, 170000);
    this.flyTo(viewer, defaultDestination);
  }

  private transformCartesianHeadingPitchRangeToCartesian(positionCartesian:any, heading:any, pitch:any, newRoll: any, range:any, result:any, viewer:any) {
    let position = Cesium.Cartesian3.clone(positionCartesian, result);
    let ellipsoid = viewer.scene.mapProjection.ellipsoid;
    let headingPitchRoll = new Cesium.HeadingPitchRoll(heading - Math.PI/2, pitch + Math.PI, newRoll);

    // And pass that to fromHeadingPitchRoll:
    let quaternion = Cesium.Quaternion.fromHeadingPitchRoll(headingPitchRoll, new Cesium.Quaternion());

    // Find a point from which we can see the target with specified pitch and roll
    let pitchRollMatrix3 = Cesium.Matrix3.fromQuaternion(quaternion, new Cesium.Matrix3());
    let localViewDir = Cesium.Matrix3.multiplyByVector(pitchRollMatrix3, Cesium.Cartesian3.fromElements(1.0, 0.0, 0.0), new Cesium.Cartesian3());
    let orientationMatrix3 = Cesium.Matrix4.getRotation(Cesium.Transforms.eastNorthUpToFixedFrame(position, ellipsoid), new Cesium.Matrix3());

    // Transform from local to global cartesian
    let direction = Cesium.Matrix3.multiplyByVector(orientationMatrix3, localViewDir, localViewDir);
    Cesium.Cartesian3.multiplyByScalar(direction, range, direction);
    Cesium.Cartesian3.add(position, direction, position);
    return position;
  }

  setDefaultRotation(viewer: any) {
    let newPitch = viewer.camera.pitch;
    let newRoll = viewer.camera.roll;
    let result = Cesium.Cartesian3.fromDegrees(0, 0);
    let ray = viewer.camera.getPickRay(new Cesium.Cartesian2(
      Math.round(viewer.scene.canvas.clientWidth / 2),
      Math.round(viewer.scene.canvas.clientHeight / 2)
    ));
    let position = viewer.scene.globe.pick(ray, viewer.scene);
    let range = Cesium.Cartesian3.distance(position, viewer.camera.position);
    let newCameraPosition = this.transformCartesianHeadingPitchRangeToCartesian(position, 0, newPitch, newRoll, range, result, viewer);

    viewer.camera.flyTo({
      destination: newCameraPosition,
      duration: 1,
      orientation: {
        heading: Cesium.Math.toRadians(0.0),
        pitch: newPitch,
        roll: newRoll
      },
    });
  }

  flyTo(viewer: any, moveDestination: any) {
    viewer.camera.flyTo({
      destination: moveDestination,
      orientation: { // 카메라 앵글 객체
        heading : Cesium.Math.toRadians(0.0),
        pitch : Cesium.Math.toRadians(-90.0),
        roll : 0.0
      },
      duration: 1
    });
  }

  lookAtViewer(viewer: any, subViewer: any) {
    // console.log('1111111111112');
    let ray = viewer.camera.getPickRay(new Cesium.Cartesian2(
      Math.round(viewer.scene.canvas.clientWidth / 2),
      Math.round(viewer.scene.canvas.clientHeight / 2)
    ));
    // console.log('1111111111113');
    let position = viewer.scene.globe.pick(ray, viewer.scene);
    // var cartographic = Cesium.Ellipsoid.WGS84.cartesianToCartographic(position);
    // var height = cartographic.height;
    let range = Cesium.Cartesian3.distance(position, viewer.camera.position);
    subViewer.camera.lookAt(position, new Cesium.HeadingPitchRange(viewer.camera.heading, viewer.camera.pitch, range));
    // console.log('1111111111114');
  }

  zoomIn(viewer: any) {
    viewer.camera.zoomIn();
  }

  zoomOut(viewer: any) {
    viewer.camera.zoomOut();
  }
}

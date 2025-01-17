import {Injectable} from '@angular/core';

declare const Cesium: any;
import {TimeUtil} from "../../common/time-util";

@Injectable({
  providedIn: 'root'
})
export class CesiumUtilService {

  constructor() {}

  downloadNowWindow(viewer: any) {

    const time = TimeUtil.getCurrentDate();
    const canvas = viewer.scene.canvas;
    const MIME_TYPE = "image/png";
    const imgURL = canvas.toDataURL(MIME_TYPE);
    const dlLink:any = document.createElement('a');

    dlLink.download = `KDRWF_${time}`;
    dlLink.href = imgURL;
    dlLink.dataset.downloadurl = [MIME_TYPE, dlLink.download, dlLink.href].join(':');

    document.body.appendChild(dlLink);
    dlLink.click();
    document.body.removeChild(dlLink);
  }

  getCenterLocation(viewer: any, viewerHeight: any) {
    // console.log(viewer.container.clientWidth / 2, viewer.container.clientHeight / 2);
    let windowPosition = new Cesium.Cartesian2((viewer.container.clientWidth) / 2, viewer.container.clientHeight / 2);
    let pickRay = viewer.scene.camera.getPickRay(windowPosition);
    let pickPosition = viewer.scene.globe.pick(pickRay, viewer.scene);
    let pickPositionCartographic = viewer.scene.globe.ellipsoid.cartesianToCartographic(pickPosition);

    return Cesium.Cartesian3.fromDegrees(pickPositionCartographic.longitude * (180/Math.PI) , pickPositionCartographic.latitude * (180/Math.PI), viewerHeight);
  }
}

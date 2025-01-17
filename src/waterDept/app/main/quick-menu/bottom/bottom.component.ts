import {Component, Input} from '@angular/core';
import {CesiumCameraService} from "../../../cesium/service/cesium-camera.service";

@Component({
  selector: 'app-bottom',
  templateUrl: './bottom.component.html',
  styleUrls: ['./bottom.component.css']
})
export class BottomComponent {

  @Input() viewer: any;
  @Input() cameraHeight = '0';
  @Input() cameraAngle = '0';

  constructor(private cesiumCameraService: CesiumCameraService) { }

  defaultFlyTo() {
    this.cesiumCameraService.setDefaultFlyTo(this.viewer);
  }

  defaultRotation() {
    this.cesiumCameraService.setDefaultRotation(this.viewer);
  }

  zoomIn() {
    this.cesiumCameraService.zoomIn(this.viewer);
  }

  zoomOut() {
    this.cesiumCameraService.zoomOut(this.viewer);
  }
}

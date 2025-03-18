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
    //console.log("zoomIn_call");
    const altitude = this.viewer.camera.positionCartographic.height; // 카메라의 고도 가져오기
    //console.log(`zic 카메라 고도: ${altitude} 미터. `);

    if (altitude > 80000 ) { // 
      this.cesiumCameraService.zoomIn(this.viewer);  
    }
  }

  zoomOut() {
    this.cesiumCameraService.zoomOut(this.viewer);
  }
}

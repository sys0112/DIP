import {Component, EventEmitter, Input, Output} from '@angular/core';
import {CesiumUtilService} from "../../../cesium/service/cesium-util.service";
import {CesiumLayerService} from "../../../cesium/service/cesium-layer.service";
import {CesiumMeasurementService} from "../../../cesium/service/cesium-measurement.service";
import {CesiumService} from "../../../cesium/service/cesium.service";
import {CctvService} from "../../module/cctv/cctv.service";
import {CctvComponentData, CctvResponseInterface} from "../../../interface/cctv.interface";
import {Observable} from "rxjs";
import {DataShareService} from "../../common-service/data-share.service";
import {CesiumEntityService} from "../../../cesium/service/cesium-entity.service";

@Component({
  selector: 'app-top',
  templateUrl: './top.component.html',
  styleUrls: ['./top.component.css']
})
export class TopComponent {

  @Input() viewer: any;
  @Output() setSubViewer = new EventEmitter<{subViewerState: string}>();

  subViewerState: string = 'close';
  cctvState: string = 'off';
  eventHandler: any = undefined;

  measurementHandler: any = undefined;

  constructor(private cesiumService: CesiumService,
              private cesiumUtilService: CesiumUtilService,
              private cesiumLayerService: CesiumLayerService,
              private cesiumMeasurementService: CesiumMeasurementService,
              private cesiumEntityService: CesiumEntityService,
              private dataShareService: DataShareService,
              private cctvService: CctvService) { }

  setUp2DMap() {
    this.cesiumLayerService.setUp2DMapLayer(this.viewer);
  }

  setUp3DMap() {
    this.cesiumLayerService.setUp3DMapLayer(this.viewer);
  }

  startDistanceMeasurement() {
    this.measurementHandler?.destroy();
    this.measurementHandler = this.cesiumMeasurementService.startDistanceMeasurement(this.viewer);
  }

  startAreaMeasurement() {
    this.measurementHandler?.destroy();
    this.measurementHandler = this.cesiumMeasurementService.startAreaMeasurement(this.viewer);
  }

  startHeightMeasurement() {
    this.measurementHandler?.destroy();
    this.measurementHandler = this.cesiumMeasurementService.startHeightMeasurement(this.viewer);
  }

  clearMeasurement() {
    this.measurementHandler?.destroy();
    this.measurementHandler = undefined;
    this.cesiumMeasurementService.clearMeasurement(this.viewer);
  }

  downloadNowWindow() {
    this.cesiumUtilService.downloadNowWindow(this.viewer);
  }

  setDualViewer() {
    if(this.subViewerState == 'close') {
      this.setSubViewer.emit({'subViewerState': 'open'});
      this.subViewerState = 'open';
    }
    else {
      this.setSubViewer.emit({'subViewerState': 'close'});
      this.subViewerState = 'close';
    }
  }

  setCctv() {
    if(this.cctvState == 'off') {
      let request: Observable<CctvResponseInterface> = this.cctvService.requestCctv();
      request.subscribe(data => {
        this.eventHandler = this.cctvService.showCctvBillboard(this.viewer, data);
      });
      this.cctvState = 'on';
    }
    else {
      this.cctvService.closeCctvBillboard(this.viewer);
      this.cctvService.removeCctvEventHandler(this.eventHandler);
      this.dataShareService.changeCctvComponentData(new CctvComponentData(false));
      this.cctvState = 'off';
    }
  }
}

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

  constructor(private cesiumService: CesiumService,
              private cesiumUtilService: CesiumUtilService,
              private cesiumLayerService: CesiumLayerService,
              private cesiumMeasurementService: CesiumMeasurementService,
              private cesiumEntityService: CesiumEntityService,
              private dataShareService: DataShareService,
              private cctvService: CctvService) { }

}

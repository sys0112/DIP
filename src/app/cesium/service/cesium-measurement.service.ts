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

}

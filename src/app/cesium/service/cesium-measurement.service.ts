import {Injectable} from '@angular/core';
import {CesiumEntityService} from "./cesium-entity.service";

@Injectable({
  providedIn: 'root'
})
export class CesiumMeasurementService {

  constructor(private cesiumEntityService: CesiumEntityService) { }

}

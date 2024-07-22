import {Component} from '@angular/core';
import {LayoutCommonService} from "../../common-service/layout-common.service";

declare const $:any;

@Component({
  selector: 'app-transport',
  templateUrl: './transport.component.html',
  styleUrls: ['./transport.component.css']
})
export class TransportComponent {

  constructor(private layoutCommonService:LayoutCommonService) { }

  /** 교통 **/

  onClickRoadTemperature() {
    this.layoutCommonService.initLeftEvent(true);
    $('.floating-box.road_surface_temperature').show();
  }

  onClickSurfaceWater() {
    this.layoutCommonService.initLeftEvent(true);
    $('.floating-box.surface_water').show();
  }

  onClickFreezing() {
    this.layoutCommonService.initLeftEvent(false);
    this.layoutCommonService.initChart();
    $('.floating-box.road-freezing').show();
    $('.floating-box.location').hide();
  }

  onClickRainfall() {
    this.layoutCommonService.initLeftEvent(true);
    $('.floating-box.rainfall').show();
  }

  onClickFog() {
    this.layoutCommonService.initLeftEvent(true);
    $('.floating-box.fog').show();
  }
}

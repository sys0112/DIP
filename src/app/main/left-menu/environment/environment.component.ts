import { Component } from '@angular/core';
import {LayoutCommonService} from "../../common-service/layout-common.service";

declare const $:any;

@Component({
  selector: 'app-environment',
  templateUrl: './environment.component.html',
  styleUrls: ['./environment.component.css']
})
export class EnvironmentComponent {

  constructor(private layoutCommonService:LayoutCommonService) { }

  /** 환경 **/

  onClickTemp() {
    this.layoutCommonService.initLeftEvent(true);
    $('.floating-box.temp').show();
  }

  onClickWind() {
    this.layoutCommonService.initLeftEvent(true);
    $('.floating-box.wind').show();
  }

  onClickHumidity() {
    this.layoutCommonService.initLeftEvent(true);
    $('.floating-box.humidity').show();
  }
}

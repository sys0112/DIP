import { Component } from '@angular/core';
import {LayoutCommonService} from "../../common-service/layout-common.service";

declare const $:any;

@Component({
  selector: 'app-life',
  templateUrl: './life.component.html',
  styleUrls: ['./life.component.css']
})
export class LifeComponent {

  constructor(private layoutCommonService:LayoutCommonService) {  }

  /** 행정·주거·생활복지 **/
  onClickForecast() {
    this.layoutCommonService.initLeftEvent(true);
    $('.floating-box.forecast').show();
  }

  onClickThunderStroke() {
    this.layoutCommonService.initLeftEvent(true);
    $('.floating-box.thunder_stroke').show();
  }

  onClickFoodPoisoning() {
    this.layoutCommonService.initLeftEvent(true);
    $('.floating-box.food_poisoning').show();
  }

  onClickLungDisease() {
    this.layoutCommonService.initLeftEvent(true);
    $('.floating-box.lung_disease').show();
  }

  onClickApoplexy() {
    this.layoutCommonService.initLeftEvent(true);
    $('.floating-box.apoplexy').show();
  }

  onClickCold() {
    this.layoutCommonService.initLeftEvent(true);
    $('.floating-box.cold').show();
  }

  onClickPollen() {
    this.layoutCommonService.initLeftEvent(true);
    $('.floating-box.pollen').show();
  }

  onClickHeatDisease() {
    this.layoutCommonService.initLeftEvent(true);
    $('.floating-box.heat_disease').show();
  }

  openPopup() { }
}

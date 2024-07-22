import { Component } from '@angular/core';
import {LayoutCommonService} from "../../common-service/layout-common.service";

declare const $:any;

@Component({
  selector: 'app-energe',
  templateUrl: './energe.component.html',
  styleUrls: ['./energe.component.css']
})
export class EnergeComponent {

  constructor(private layoutCommonService:LayoutCommonService) { }

  /** 에너지 **/
  onClickSolar() {
    this.layoutCommonService.initLeftEvent(true);
    $('.floating-box.solar').show();
  }
}

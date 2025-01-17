import {Component} from '@angular/core';
import {TempService} from "./temp.service";
import {LayoutCommonService} from "../../../common-service/layout-common.service";

@Component({
  selector: 'app-temp',
  templateUrl: './temp.component.html',
  styleUrls: ['./temp.component.css']
})
export class TempComponent {

  constructor(private tempService: TempService,
              private layoutCommonService: LayoutCommonService) { }
  closeTempComponent(){
    this.layoutCommonService.initMain();
  }
}

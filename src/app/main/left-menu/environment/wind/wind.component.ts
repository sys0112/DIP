import {Component} from '@angular/core';
import {WindService} from "./wind.service";
import {LayoutCommonService} from "../../../common-service/layout-common.service";

@Component({
  selector: 'app-wind',
  templateUrl: './wind.component.html',
  styleUrls: ['./wind.component.css']
})
export class WindComponent {

  constructor(private windService: WindService,
              private layoutCommonService: LayoutCommonService) { }

  closeWindComponent(){
    this.layoutCommonService.initMain();
  }

}

import {Component, OnInit} from '@angular/core';
import {HumidityService} from "./humidity.service";
import {LayoutCommonService} from "../../../common-service/layout-common.service";

@Component({
  selector: 'app-humidity',
  templateUrl: './humidity.component.html',
  styleUrls: ['./humidity.component.css']
})
export class HumidityComponent implements OnInit {

  constructor(private humidityService: HumidityService,
              private layoutCommonService: LayoutCommonService) { }

  ngOnInit(): void { }

  closeHumidityComponent(){
    this.layoutCommonService.initMain();
  }
}

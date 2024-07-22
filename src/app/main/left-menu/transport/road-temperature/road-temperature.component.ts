import {Component, OnInit} from '@angular/core';
import {RoadTemperatureService} from "./road-temperature.service";
import {LayoutCommonService} from "../../../common-service/layout-common.service";

@Component({
  selector: 'app-road-temperature',
  templateUrl: './road-temperature.component.html',
  styleUrls: ['./road-temperature.component.css']
})
export class RoadTemperatureComponent implements OnInit {

  constructor(private roadTemperatureService: RoadTemperatureService,
              private layoutCommonService: LayoutCommonService) { }

  ngOnInit(): void { }

  closeRoadTempComponent(){
    this.layoutCommonService.initMain();
  }
}

import {Component, OnInit} from '@angular/core';
import {ForecastService} from "./forecast.service";
import {LayoutCommonService} from "../../../common-service/layout-common.service";

@Component({
  selector: 'app-forecast',
  templateUrl: './forecast.component.html',
  styleUrls: ['./forecast.component.css']
})
export class ForecastComponent implements OnInit {

  constructor(private forecastService: ForecastService,
              private layoutCommonService: LayoutCommonService) { }

  ngOnInit(): void { }

  closeForecastComponent(){
    this.layoutCommonService.initMain();
  }
}

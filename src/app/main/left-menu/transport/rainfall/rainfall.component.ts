import {Component, OnInit} from '@angular/core';
import {RainfallService} from "./rainfall.service";
import {LayoutCommonService} from "../../../common-service/layout-common.service";

@Component({
  selector: 'app-rainfall',
  templateUrl: './rainfall.component.html',
  styleUrls: ['./rainfall.component.css']
})
export class RainfallComponent implements OnInit {

  constructor(private rainfallService: RainfallService,
              private layoutCommonService: LayoutCommonService) { }

  ngOnInit(): void { }

  closeRainFallComponent(){
    this.layoutCommonService.initMain();
  }
}

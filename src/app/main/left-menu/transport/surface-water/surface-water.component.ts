import {Component, OnInit} from '@angular/core';
import {SurfaceWaterService} from "./surface-water.service";
import {LayoutCommonService} from "../../../common-service/layout-common.service";

@Component({
  selector: 'app-surface-water',
  templateUrl: './surface-water.component.html',
  styleUrls: ['./surface-water.component.css']
})
export class SurfaceWaterComponent implements OnInit {

  constructor(private surfaceWaterService: SurfaceWaterService,
              private layoutCommonService: LayoutCommonService) { }

  ngOnInit(): void { }

  closeSurfaceWaterComponent(){
    this.layoutCommonService.initMain();
  }
}

import {Component, OnInit} from '@angular/core';
import {FogService} from "./fog.service";
import {LayoutCommonService} from "../../../common-service/layout-common.service";

@Component({
  selector: 'app-fog',
  templateUrl: './fog.component.html',
  styleUrls: ['./fog.component.css']
})
export class FogComponent implements OnInit {

  constructor(private fogService: FogService,
              private layoutCommonService: LayoutCommonService) { }

  ngOnInit(): void { }

  closeFogComponent() {
    this.layoutCommonService.initMain();
  }
}

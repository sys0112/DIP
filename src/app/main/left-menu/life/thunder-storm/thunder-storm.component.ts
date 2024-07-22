import { Component, OnInit} from '@angular/core';
import {ThunderStormService} from "./thunder-storm.service";
import {LayoutCommonService} from "../../../common-service/layout-common.service";

@Component({
  selector: 'app-thunder-storm',
  templateUrl: './thunder-storm.component.html',
  styleUrls: ['./thunder-storm.component.css']
})
export class ThunderStormComponent implements OnInit {

  constructor(private thunderStormService: ThunderStormService,
              private layoutCommonService: LayoutCommonService) { }

  ngOnInit(): void {
  }

  closeThunderStormComponent(){
    this.layoutCommonService.initMain();
  }
}

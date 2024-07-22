import {Component, OnInit} from '@angular/core';
import {ApoplexyService} from "./apoplexy.service";
import {LayoutCommonService} from "../../../common-service/layout-common.service";

@Component({
  selector: 'app-apoplexy',
  templateUrl: './apoplexy.component.html',
  styleUrls: ['./apoplexy.component.css']
})
export class ApoplexyComponent implements OnInit {

  constructor(private apoplexyService: ApoplexyService,
              private layoutCommonService: LayoutCommonService) { }

  ngOnInit(): void { }

  closeApoplexyComponent(){
    this.layoutCommonService.initMain();
  }
}

import {Component, OnInit} from '@angular/core';
import {ColdService} from "./cold.service";
import {LayoutCommonService} from "../../../common-service/layout-common.service";

@Component({
  selector: 'app-cold',
  templateUrl: './cold.component.html',
  styleUrls: ['./cold.component.css']
})
export class ColdComponent implements OnInit {

  constructor(private coldService: ColdService,
              private layoutCommonService: LayoutCommonService) { }

  ngOnInit(): void { }

  closeColdComponent(){
    this.layoutCommonService.initMain();
  }
}

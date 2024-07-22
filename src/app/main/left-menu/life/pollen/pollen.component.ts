import {Component, OnInit} from '@angular/core';
import {PollenService} from "./pollen.service";
import {LayoutCommonService} from "../../../common-service/layout-common.service";

@Component({
  selector: 'app-pollen',
  templateUrl: './pollen.component.html',
  styleUrls: ['./pollen.component.css']
})
export class PollenComponent implements OnInit {

  constructor(private pollenService: PollenService,
              private layoutCommonService: LayoutCommonService) { }

  ngOnInit(): void { }

  closePollenComponent(){
    this.layoutCommonService.initMain();
  }
}

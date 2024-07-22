import {Component, OnInit} from '@angular/core';
import {WindService} from "./wind.service";
import {LayoutCommonService} from "../../../common-service/layout-common.service";

@Component({
  selector: 'app-wind',
  templateUrl: './wind.component.html',
  styleUrls: ['./wind.component.css']
})
export class WindComponent implements OnInit {

  constructor(private windService: WindService,
              private layoutCommonService: LayoutCommonService) { }

  ngOnInit() { }

  closeWindComponent(){
    this.layoutCommonService.initMain();
  }

}

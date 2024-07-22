import {Component, OnInit} from '@angular/core';
import {TempService} from "./temp.service";
import {LayoutCommonService} from "../../../common-service/layout-common.service";

@Component({
  selector: 'app-temp',
  templateUrl: './temp.component.html',
  styleUrls: ['./temp.component.css']
})
export class TempComponent implements OnInit {

  constructor(private tempService: TempService,
              private layoutCommonService: LayoutCommonService) { }

  ngOnInit(): void {
  }
  getTempLayer(str:any){
    // if(str == "temp") {
    //   this.tempService.getTempLayer();
    //   //$('#temp .dropdown-toggle').text('일조량');
    // }
    // if(str == "cityUCAS") {
    //   this.tempService.getUCASTempLayer();
    //   $('#temp .dropdown-toggle').text('복사온도');
    // }
    // if(str == "cityPTHL") {
    //   this.tempService.getPTHLTempLayer();
    //   $('#temp .dropdown-toggle').text('인지온도');
    // }
  }
  closeTempComponent(){
    this.layoutCommonService.initMain();
  }
}

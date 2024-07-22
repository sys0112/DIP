import {Component, OnInit} from '@angular/core';
import {SolarService} from "./solar.service";
import {LayoutCommonService} from "../../../common-service/layout-common.service";
declare var $: any;

@Component({
  selector: 'app-solar',
  templateUrl: './solar.component.html',
  styleUrls: ['./solar.component.css']
})
export class SolarComponent implements OnInit {

  constructor(private solarService: SolarService,
              private layoutCommonService: LayoutCommonService) { }

  ngOnInit(): void {}

  getSolarLayer(type:string) {
    if (type == "solar") {
      $('#solar .dropdown-toggle').text('일사량');
    } else if (type == "power") {
      $('#solar .dropdown-toggle').text('발전량');
    } else if (type == "cumPower") {
      $('#solar .dropdown-toggle').text('누적발전량');
    }
    else if (type == "sun") {
      $('#solar .dropdown-toggle').text('일조량');
    }
    else if (type == "cloud") {
      $('#solar .dropdown-toggle').text('운장량');
    }
  }

  closeSolarComponent(){
    this.layoutCommonService.initMain();
  }
}

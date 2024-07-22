import {Component, OnInit} from '@angular/core';
import {HeatDiseaseService} from "./heat-disease.service";
import {LayoutCommonService} from "../../../common-service/layout-common.service";

@Component({
  selector: 'app-heat-disease',
  templateUrl: './heat-disease.component.html',
  styleUrls: ['./heat-disease.component.css']
})
export class HeatDiseaseComponent implements OnInit {

  constructor(private heatDiseaseService: HeatDiseaseService,
              private layoutCommonService: LayoutCommonService) { }

  ngOnInit(): void { }

  closeHeatDiseaseComponent(){
    this.layoutCommonService.initMain();
  }
}

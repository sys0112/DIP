import {Component, OnInit} from '@angular/core';
import {LungDiseaseService} from "./lung-disease.service";
import {LayoutCommonService} from "../../../common-service/layout-common.service";

@Component({
  selector: 'app-lung-disease',
  templateUrl: './lung-disease.component.html',
  styleUrls: ['./lung-disease.component.css']
})
export class LungDiseaseComponent implements OnInit {

  constructor(private lungDiseaseService: LungDiseaseService,
              private layoutCommonService: LayoutCommonService) { }

  ngOnInit(): void { }

  closeLungDiseaseComponent(){
    this.layoutCommonService.initMain();
  }
}

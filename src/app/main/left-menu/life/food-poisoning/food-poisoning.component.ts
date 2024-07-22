import {Component, OnInit} from '@angular/core';
import {FoodPoisoningService} from "./food-poisoning.service";
import {LayoutCommonService} from "../../../common-service/layout-common.service";

@Component({
  selector: 'app-food-poisoning',
  templateUrl: './food-poisoning.component.html',
  styleUrls: ['./food-poisoning.component.css']
})
export class FoodPoisoningComponent implements OnInit {

  constructor(private foodPoisoning: FoodPoisoningService,
              private layoutCommonService: LayoutCommonService) { }

  ngOnInit(): void { }

  closeFoodPoisoningComponent(){
    this.layoutCommonService.initMain();
  }
}

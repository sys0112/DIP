import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import {ChartDayConditionData} from "../../../../../../interface/chart.interface";
import {ChartConditionService} from "../chart-condition.service";
import {ChartService} from "../../../chart.service";

@Component({
  selector: 'app-chart-condition-past-year',
  templateUrl: './chart-condition-past-year.component.html',
})
export class ChartConditionPastYearComponent {

  @Output() requestChartData = new EventEmitter<any>();

  startYear  : string = '2022';
  endYear    : string = '2022';
  chartConditionData: ChartDayConditionData;
  chartData: any;

  constructor(private chartService: ChartService,
              private chartConditionService: ChartConditionService) {
    this.chartConditionData = chartConditionService.getPastYearCondition(this.startYear, this.endYear);
  }

  async selectStartYear(startYear:string) {
    this.startYear = startYear;
    this.chartConditionData = this.chartConditionService.getPastYearCondition(this.startYear, this.endYear);
  }

  async selectEndYear(endYear:string) {
    this.endYear = endYear;
    this.chartConditionData = this.chartConditionService.getPastYearCondition(this.startYear, this.endYear);
  }

}

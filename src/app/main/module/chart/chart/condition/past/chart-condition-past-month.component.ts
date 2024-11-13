import {Component, EventEmitter, Output} from '@angular/core';
import {ChartDayConditionData} from "../../../../../../interface/chart.interface";
import {ChartConditionService} from "../chart-condition.service";
import {ChartService} from "../../../chart.service";

@Component({
  selector: 'app-chart-condition-past-month',
  templateUrl: './chart-condition-past-month.component.html',
})
export class ChartConditionPastMonthComponent {

  @Output() requestChartData = new EventEmitter<any>();

  startYear  : string = '2022';
  endYear    : string = '2022';
  startMonth : string = '08';
  endMonth   : string = '08';

  chartConditionData: ChartDayConditionData;
  chartData: any;

  constructor(private chartService: ChartService,
              private chartConditionService: ChartConditionService) {
    this.chartConditionData = chartConditionService.getPastMonthCondition(this.startYear, this.endYear, this.startMonth, this.endMonth);
  }


  async selectStartYear(startYear:string) {
    this.startYear = startYear;
    this.chartConditionData = this.chartConditionService.getPastMonthCondition(this.startYear, this.endYear, this.startMonth, this.endMonth);
  }

  async selectEndYear(endYear:string) {
    this.endYear = endYear;
    this.chartConditionData = this.chartConditionService.getPastMonthCondition(this.startYear, this.endYear, this.startMonth, this.endMonth);
  }

  async selectStartMonth(startMonth:string) {
    this.startMonth = startMonth;
    this.chartConditionData = this.chartConditionService.getPastMonthCondition(this.startYear, this.endYear, this.startMonth, this.endMonth);
  }

  async selectEndMonth(endMonth:string) {
    this.endMonth = endMonth;
    this.chartConditionData = this.chartConditionService.getPastMonthCondition(this.startYear, this.endYear, this.startMonth, this.endMonth);
  }

}

import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import {ChartDayConditionData} from "../../../../../../interface/chart.interface";
import {ChartConditionService} from "../chart-condition.service";
import {ChartService} from "../../../chart.service";

@Component({
  selector: 'app-chart-condition-past-month',
  templateUrl: './chart-condition-past-month.component.html',
  //styleUrls: ['./chart.component.css']
})
export class ChartConditionPastMonthComponent implements OnInit {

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

  ngOnInit(): void { }

  async selectStartYear(startYear:string) {
    this.startYear = startYear;
    this.chartConditionData = this.chartConditionService.getPastMonthCondition(this.startYear, this.endYear, this.startMonth, this.endMonth);
    await this.requestChartDataAndEmit();
  }

  async selectEndYear(endYear:string) {
    this.endYear = endYear;
    this.chartConditionData = this.chartConditionService.getPastMonthCondition(this.startYear, this.endYear, this.startMonth, this.endMonth);
    await this.requestChartDataAndEmit();
  }

  async selectStartMonth(startMonth:string) {
    this.startMonth = startMonth;
    this.chartConditionData = this.chartConditionService.getPastMonthCondition(this.startYear, this.endYear, this.startMonth, this.endMonth);
    await this.requestChartDataAndEmit();
  }

  async selectEndMonth(endMonth:string) {
    this.endMonth = endMonth;
    this.chartConditionData = this.chartConditionService.getPastMonthCondition(this.startYear, this.endYear, this.startMonth, this.endMonth);
    await this.requestChartDataAndEmit();
  }

  async requestChartDataAndEmit() {
    this.chartData = await this.chartService.getChartDataByCondition(this.chartConditionData);
    this.requestChartData.emit(this.chartData);
  }
}

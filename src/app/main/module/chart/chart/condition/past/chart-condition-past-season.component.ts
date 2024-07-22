import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import {ChartService} from "../../../chart.service";
import {ChartConditionService} from "../chart-condition.service";
import {ChartDayConditionData} from "../../../../../../interface/chart.interface";

@Component({
  selector: 'app-chart-condition-past-season',
  templateUrl: './chart-condition-past-season.component.html',
})
export class ChartConditionPastSeasonComponent implements OnInit  {

  @Output() requestChartData = new EventEmitter<any>();

  year = '2022';
  season = '가을(9월, 10월, 11월)';
  chartConditionData: ChartDayConditionData;
  chartData: any;

  constructor(private chartService: ChartService,
              private chartConditionService: ChartConditionService) {
    this.chartConditionData = chartConditionService.getPastSeasonCondition(this.season, this.year);
  }

  ngOnInit(): void { }

  async selectYear(year: string) {
    this.year = year;
    this.chartConditionData = this.chartConditionService.getPastSeasonCondition(this.season, this.year);
    await this.requestChartDataAndEmit();
  }

  async selectSeason(season: string) {
    this.season = season;
    this.chartConditionData = await this.chartConditionService.getPastSeasonCondition(this.season, this.year);
    await this.requestChartDataAndEmit();
  }

  async requestChartDataAndEmit() {
    this.chartData = await this.chartService.getChartDataByCondition(this.chartConditionData);
    this.requestChartData.emit(this.chartData);
  }
}

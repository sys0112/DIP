import {Component, EventEmitter, OnInit, Output, ViewChild} from '@angular/core';
import { ChartPastComponent} from './type/past/chart-past.component'
import { ChartNowComponent} from './type/now/chart-now.component';
import { ChartFutureComponent} from './type/future/chart-future.component';
import {ChartDayConditionData, ChartDayData, ChartHourConditionData, ChartHourData} from "../../../../interface/chart.interface";
import {ChartService} from "../chart.service";

@Component({
  selector: 'app-chart',
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.css']
})
export class ChartComponent implements OnInit {

  @ViewChild(ChartPastComponent) chartPastComponent : ChartPastComponent | undefined;
  @ViewChild(ChartNowComponent) chartNowComponent: ChartNowComponent | undefined;
  @ViewChild(ChartFutureComponent) chartFutureComponent: ChartFutureComponent | undefined;

  @Output() chartHideEvent = new EventEmitter<{chartType: string, chartData: any, chartDataType: string}>();

  constructor(private chartService: ChartService) { }

  chartType = '';

  selectedPastConditionType: string = '계절';

  selectedPastChart : string  = '기온';
  selectedNowChart : string  = '기온';
  selectedFutureChart : string  = '기온';

  selectedPastChartType : string  = 'temp';
  selectedNowChartType : string  = 'temp';
  selectedFutureChartType : string  = 'temp';

  pastChartData : any = undefined;
  pastChartConditionData: ChartDayConditionData | undefined;

  nowChartData : any = undefined;
  nowChartConditionData: ChartDayConditionData | undefined;

  futureChartData : any = undefined;
  futureChartConditionData: ChartDayConditionData | undefined;

  async ngOnInit(): Promise<void> {
    this.pastChartConditionData = new ChartDayConditionData('2022', '2022', '06', '07', "01", "31");
    this.nowChartConditionData = new ChartHourConditionData('2022', '2022', '08', '08', "01", "03");
    this.futureChartConditionData = new ChartDayConditionData('2022', '2022', '08', '08', "04", "10");

    this.pastChartData = await this.chartService.getChartDataByCondition(this.pastChartConditionData);
    this.nowChartData = await this.chartService.getChartDataByCondition(this.nowChartConditionData);
    this.futureChartData = await this.chartService.getChartDataByCondition(this.futureChartConditionData);

    this.drawPastChart(this.pastChartData);
    this.drawNowChart(this.nowChartData);
    this.drawFutureChart(this.futureChartData);
  }

  hideChart(chartType: string, chartData: any, chartDataType: string) {
    this.chartHideEvent.emit({'chartType': chartType, 'chartData': chartData, 'chartDataType': chartDataType});
  }

  drawPastChart(chartData: Array<ChartDayData>) {
    this.pastChartData = chartData;
    this.chartPastComponent?.drawChart(this.selectedPastChartType, chartData);
  }

  drawNowChart(chartData: Array<ChartDayData>) {
    this.nowChartData = chartData;
    this.chartNowComponent?.drawChart(this.selectedNowChartType, chartData);
  }

  drawFutureChart(chartData: Array<ChartDayData>) {
    this.futureChartData = chartData;
    this.chartFutureComponent?.drawChart(this.selectedFutureChartType, chartData);
  }

  selectChart(chartTemplateType:string, template:string, chartType:string) {
    if(template == 'past') {
      this.selectedPastChart = chartTemplateType;
      this.selectedPastChartType = chartType;
      this.chartPastComponent?.drawChart(chartType, this.pastChartData);
    }
    if(template == 'now') {
      this.selectedNowChart = chartTemplateType;
      this.selectedNowChartType = chartType;
      this.chartNowComponent?.drawChart(chartType, this.nowChartData);
    }
    if(template == 'future') {
      this.selectedFutureChart = chartTemplateType;
      this.selectedFutureChartType = chartType;
      this.chartFutureComponent?.drawChart(chartType, this.futureChartData);
    }
  }

  setChartType(type: string) {
    this.chartType = type;
  }
}

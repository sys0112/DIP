import {Component, OnInit} from '@angular/core';
import {ChartService} from "../chart.service";

@Component({
  selector: 'app-chart-detail',
  templateUrl: './chart-detail.component.html',
  styleUrls: ['./chart-detail.component.css']
})
export class ChartDetailComponent implements OnInit {

  constructor(public chartService: ChartService) { }

  chartDivId1 : string = 'freezing-detail-chart';
  chartDivId2 : string = 'temp-detail-chart';
  chartDivId3 : string = 'wind-detail-chart';
  chartDivId4 : string = 'hum-detail-chart';
  chartDivId5 : string = 'rain-detail-chart';
  chartDivId6 : string = 'groundTemp-detail-chart';

  ngOnInit(): void { }

  drawChart(chartData:any, chartDataType: string) {
    this.chartService.chartFreezing(this.chartDivId1, chartData, chartDataType); //결빙발생 빈도
    this.chartService.chartTemp(this.chartDivId2, chartData, chartDataType); // 기온
    this.chartService.chartWind(this.chartDivId3, chartData, chartDataType);  // 풍속/기압
    this.chartService.chartHum(this.chartDivId4, chartData, chartDataType); // 습도
    this.chartService.chartRain(this.chartDivId5, chartData, chartDataType);  // 강우량
    this.chartService.chartgroundTemp(this.chartDivId6, chartData, chartDataType); // 노면온도
  }
}

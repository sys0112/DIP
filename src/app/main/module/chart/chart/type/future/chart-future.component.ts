import { Component, OnInit } from '@angular/core';
import {ChartService} from '../../../chart.service';

@Component({
  selector: 'app-chart-future',
  templateUrl: './chart-future.component.html',
  styleUrls: ['./chart-future.component.css']
})
export class ChartFutureComponent implements OnInit {
  chartDivName : string = 'chart-future';

  constructor(public  chartService: ChartService) { }

  ngOnInit(): void {
    //this.chartService.chartCreate4(this.chartDivName, '2022', '2022', '08', '08', '04', '10');
  }

  drawChart(chartType: string, chartData: any) {
    switch (chartType) {
      case 'temp' :
        this.chartService.chartTemp(this.chartDivName, chartData, 'day'); //기온
        break;
      case 'wind' :
        this.chartService.chartWind(this.chartDivName, chartData, 'day'); //풍속
        break;
      case 'hum' :
        this.chartService.chartTemp(this.chartDivName, chartData, 'day');  //기압
        break;
      case 'rain' :
        this.chartService.chartRain(this.chartDivName, chartData, 'day');  // 강설/강우
        break;
      case 'groundTemp' :
        this.chartService.chartgroundTemp(this.chartDivName, chartData, 'day'); // 지면온도
        break;
    }
  }

}

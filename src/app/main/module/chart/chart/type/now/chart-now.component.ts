import { Component, OnInit } from '@angular/core';
import {ChartService} from '../../../chart.service';

@Component({
  selector: 'app-chart-now',
  templateUrl: './chart-now.component.html',
  styleUrls: ['./chart-now.component.css']
})
export class ChartNowComponent implements OnInit {
  chartDivName : string = 'chart-now';

  constructor(public chartService: ChartService) { }

  ngOnInit(): void {
    //this.chartService.chartCreate4(this.chartDivName, '2022', '2022', '08', '08', '01', '03');
  }

  drawChart(chartType: string, chartData: any) {
    switch (chartType) {
      case 'temp' :
        this.chartService.chartTemp(this.chartDivName, chartData, 'hour'); //기온
        break;
      case 'wind' :
        this.chartService.chartWind(this.chartDivName, chartData, 'hour'); //풍속
        break;
      case 'hum' :
        this.chartService.chartTemp(this.chartDivName, chartData, 'hour');  //기압
        break;
      case 'rain' :
        this.chartService.chartRain(this.chartDivName, chartData, 'hour');  // 강설/강우
        break;
      case 'groundTemp' :
        this.chartService.chartgroundTemp(this.chartDivName, chartData, 'hour'); // 지면온도
        break;
    }
  }

}

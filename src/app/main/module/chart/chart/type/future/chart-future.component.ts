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
  }

}

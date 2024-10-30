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
  }

}

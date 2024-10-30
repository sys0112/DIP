import { Component, OnInit } from '@angular/core';
import {ChartService} from '../../../chart.service';

@Component({
  selector: 'app-chart-past',
  templateUrl: './chart-past.component.html',
  styleUrls: ['./chart-past.component.css']
})
export class ChartPastComponent implements OnInit {
  chartDivName : string = 'chart-past';

  constructor(public chartService: ChartService) { }

  ngOnInit(): void {
    //this.chartService.chartCreate4(this.chartDivName, '2022', '2022', '06', '07', '01', '31');
  }

  drawChart(chartType: string, chartData: any) {
  }

}

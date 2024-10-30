import {Component, OnInit} from '@angular/core';
import {ChartService} from "../chart.service";

@Component({
  selector: 'app-chart-detail',
  templateUrl: './chart-detail.component.html',
  styleUrls: ['./chart-detail.component.css']
})
export class ChartDetailComponent implements OnInit {

  constructor(public chartService: ChartService) { }

  ngOnInit(): void { }

  drawChart(chartData:any, chartDataType: string) {
  }
}

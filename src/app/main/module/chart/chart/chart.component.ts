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

  constructor(private chartService: ChartService) { }

  async ngOnInit(): Promise<void> {
  }
}

import { Component, OnInit } from '@angular/core';
import {ChartService} from '../../../chart.service';

@Component({
  selector: 'app-chart-now',
  templateUrl: './chart-now.component.html',
  styleUrls: ['./chart-now.component.css']
})
export class ChartNowComponent implements OnInit {

  constructor(public chartService: ChartService) { }

  ngOnInit(): void {
  }

}

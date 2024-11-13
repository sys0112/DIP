import {Component, OnInit} from '@angular/core';
import {ChartService} from "../chart.service";

@Component({
  selector: 'app-chart',
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.css']
})
export class ChartComponent {

  constructor(private chartService: ChartService) { }
}

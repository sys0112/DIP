import {Component} from '@angular/core';
import {ChartService} from "../chart.service";

@Component({
  selector: 'app-chart-detail',
  templateUrl: './chart-detail.component.html',
  styleUrls: ['./chart-detail.component.css']
})
export class ChartDetailComponent {

  constructor(public chartService: ChartService) { }
}

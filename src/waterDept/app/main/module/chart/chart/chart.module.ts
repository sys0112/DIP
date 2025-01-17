import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartComponent } from './chart.component';
import { ChartPastComponent } from './type/past/chart-past.component';
import { ChartNowComponent } from './type/now/chart-now.component';
import { ChartFutureComponent } from './type/future/chart-future.component'
import { ChartConditionModule } from "./condition/chart-condition.module";

@NgModule({
  declarations: [
    ChartComponent,
    ChartPastComponent,
    ChartNowComponent,
    ChartFutureComponent
  ],
  imports: [
    CommonModule,
    ChartConditionModule
  ],
  exports: [
    ChartComponent
  ]
})
export class ChartModule { }

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartConditionPastSeasonComponent } from "./past/chart-condition-past-season.component";
import { ChartConditionPastMonthComponent } from "./past/chart-condition-past-month.component";
import { ChartConditionPastYearComponent } from "./past/chart-condition-past-year.component";
import { ChartConditionPastDayComponent } from "./past/chart-condition-past-day.component";

@NgModule({
  declarations: [
    ChartConditionPastSeasonComponent,
    ChartConditionPastMonthComponent,
    ChartConditionPastYearComponent,
    ChartConditionPastDayComponent
  ],
  imports: [
    CommonModule,
  ],
  exports: [
    ChartConditionPastSeasonComponent,
    ChartConditionPastMonthComponent,
    ChartConditionPastYearComponent,
    ChartConditionPastDayComponent
  ]
})
export class ChartConditionModule { }

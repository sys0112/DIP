import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GenderChartComponent } from './gender-chart.component';
import { TranslateModule } from '@ngx-translate/core';



@NgModule({
  declarations: [
    GenderChartComponent
  ],
  imports: [
    CommonModule,
    TranslateModule
  ],
  exports: [
    GenderChartComponent
  ]
})
export class GenderChartModule { }

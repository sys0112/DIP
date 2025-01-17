import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DatePickerComponent } from './date-picker.component';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ChevronIconModule } from '../../vector/chevron-icon/chevron-icon.module';



@NgModule({
  declarations: [
    DatePickerComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    TranslateModule,
    ChevronIconModule,
  ],
  exports: [
    DatePickerComponent
  ]
})
export class DatePickerModule { }

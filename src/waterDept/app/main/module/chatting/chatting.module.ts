import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChattingComponent } from './chatting.component';
import { CustomDatePipe } from './custom-date.pipe';



@NgModule({
  declarations: [
    ChattingComponent,
    CustomDatePipe,
  ],
  imports: [
    CommonModule
  ],
  exports: [
    ChattingComponent

  ]
})
export class ChattingModule { }

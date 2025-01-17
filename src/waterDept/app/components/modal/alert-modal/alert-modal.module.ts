import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertModalComponent } from './alert-modal.component';
import { ModalExitIconModule } from '../../vector/modal-exit-icon/modal-exit-icon.module';
import { TranslateModule } from '@ngx-translate/core';



@NgModule({
  declarations: [
    AlertModalComponent
  ],
  exports: [
    AlertModalComponent
  ],
  imports: [
    CommonModule,
    ModalExitIconModule,
    TranslateModule
  ]
})
export class AlertModalModule { }

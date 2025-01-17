import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HamburgerComponent } from './hamburger.component';
import { MenuIconModule } from '../../vector/menu-icon/menu-icon.module';
import { LocaleListBoxModule } from '../locale-list-box/locale-list-box.module';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';



@NgModule({
  declarations: [
    HamburgerComponent
  ],
  imports: [
    CommonModule,
    MenuIconModule,
    LocaleListBoxModule,
    RouterLink,
    TranslateModule
  ],
  exports: [
    HamburgerComponent
  ]
})
export class HamburgerModule { }

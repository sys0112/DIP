import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes } from '@angular/router';
import { CallbackComponent } from './components/callback/callback.component';


const routes: Routes = [
  { path: 'callback', component: CallbackComponent },
  // 기타 라우트...
];
@NgModule({
  declarations: [],
  imports: [
    CommonModule
  ]
})
export class AppRoutingModule { }

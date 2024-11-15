import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { CallbackComponent } from './components/callback/callback.component';
import { GisComponent } from './gis/gis.component';
import { SewerpipeComponent } from './sewerpipe/sewerpipe.component';
import { FloorComponent } from './floor/floor.component';
import { HomeComponent } from './home/home.component';
import { CctvPageComponent } from './cctv-page/cctv-page.component';

const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },  // 기본 경로를 GIS로 설정
  { path: 'callback', component: CallbackComponent },
  { path: 'gis', component: GisComponent },            // '/' 제거
  { path: 'sewerpipe', component: SewerpipeComponent }, // '/' 제거
  { path: 'floor', component: FloorComponent },         // '/' 제거
  { path: 'cctv', component: CctvPageComponent },         // '/' 제거
  { path: '**', redirectTo: 'gis' }                    // 잘못된 경로는 GIS로 리다이렉트
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forRoot(routes)
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }

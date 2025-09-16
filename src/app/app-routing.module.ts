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
  { path: 'calamityDept', component: HomeComponent, pathMatch: 'full' },
  { path: 'callback', component: CallbackComponent },
  { path: 'gis', component: GisComponent },
  { path: 'sewerpipe', component: SewerpipeComponent },
  { path: 'floor', component: FloorComponent },
  { path: 'cctv', component: CctvPageComponent },
  { path: 'calamityDept/calamityDept', component: HomeComponent },
  { path: 'calamityDept/waterDept', component: HomeComponent},
  { path: 'calamityDept/sinkholeMap', component: HomeComponent},
  { path: 'calamityDept/landslideMap', component: HomeComponent},
  // assets 경로는 라우팅에서 제외
  { path: 'assets', children: [] },  // assets 경로를 위한 빈 라우트
  // 그 외 모든 경로는 gis로 리다이렉트
  { path: '**', redirectTo: 'calamityDept' }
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

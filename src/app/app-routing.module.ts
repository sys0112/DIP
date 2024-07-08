import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {CfgService} from "./config/cfg.service";
import {SelectivePreloadingStrategyService} from "./selective-preloading-strategy.service";
import {DashboardIndexComponent} from './dashboard/index/dashboard-index.component';
import {InfectionIndexComponent} from './infection/index/infection-index.component';

const routes: Routes = [
  { path: 'infection', component: InfectionIndexComponent },
  { path: '',   redirectTo: '/infection', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardIndexComponent }];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    preloadingStrategy: SelectivePreloadingStrategyService
  })],
  exports: [RouterModule]
})
export class AppRoutingModule { }

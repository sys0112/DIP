import {APP_INITIALIZER, NgModule} from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CesiumDirective } from './cesium.directive';
import {HttpClientModule} from "@angular/common/http";
import {BrowserAnimationsModule, NoopAnimationsModule} from '@angular/platform-browser/animations';
import {MatLegacyButtonModule as MatButtonModule} from "@angular/material/legacy-button";
import {MatIconModule} from "@angular/material/icon";
import {MatLegacyInputModule as MatInputModule} from "@angular/material/legacy-input";
import {MatLegacyListModule as MatListModule} from "@angular/material/legacy-list";
import { LocaInfoComponent } from './corona-loca-info/loca-info/loca-info.component';
import {MatLegacyProgressBarModule as MatProgressBarModule} from "@angular/material/legacy-progress-bar";
import {MatLegacyDialogModule as MatDialogModule} from "@angular/material/legacy-dialog";
import {MAT_DATE_FORMATS, MatNativeDateModule, MatRippleModule} from '@angular/material/core';
import {MatLegacyOptionModule as MatOptionModule} from '@angular/material/legacy-core';
import {MatLegacySelectModule as MatSelectModule} from "@angular/material/legacy-select";
import {MatToolbarModule} from "@angular/material/toolbar";
import {MatLegacySnackBarModule as MatSnackBarModule} from "@angular/material/legacy-snack-bar";
import {TaskDialogComponent} from "./task/task-main/task-dialog.component";
import { TaskInsertComponent } from './task/task-insert/task-insert.component';
import { SignUpComponent } from './sign/sign-up/sign-up.component';
import { SignInComponent } from './sign/sign-in/sign-in.component';
import { AlertComponent } from './sign/alert/alert.component';
import { LegendComponent } from './legend/legend.component';
import {HttpConfigInterceptorService} from "./sign/http-config-interceptor.service";
import {MatSidenavModule} from "@angular/material/sidenav";
import {MatButtonToggleModule} from '@angular/material/button-toggle';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatMomentDateModule} from '@angular/material-moment-adapter';
import {MatLegacyCardModule as MatCardModule} from '@angular/material/legacy-card';
import {DashboardIndexComponent} from './dashboard/index/dashboard-index.component';
import { CardComponent } from './dashboard/card/card.component';
import {MatGridListModule} from '@angular/material/grid-list';
import { CardScheduleComponent } from './dashboard/card-schedule/card-schedule.component';
import { CardCrawlingComponent } from './dashboard/card-crawling/card-crawling.component';
import { MapCrawlingComponent } from './dashboard/map-crawling/map-crawling.component';
import { TableCrawlingComponent } from './dashboard/table-crawling/table-crawling.component';
import {MatLegacyTableModule as MatTableModule} from '@angular/material/legacy-table';
import {MatLegacyPaginatorModule as MatPaginatorModule} from '@angular/material/legacy-paginator';
import {MatLegacyTooltipModule as MatTooltipModule} from '@angular/material/legacy-tooltip';
import { SettingsComponent } from './config/settings/settings.component';
import { InfectionSettingComponent } from './config/infection-setting/infection-setting.component';
import { EnumToArrayPipe } from './utiles/enum-to-array.pipe';
import {MatBottomSheetModule} from '@angular/material/bottom-sheet';
import { InfectionIdxToValuePipe } from './utiles/index-to-value.pipe';
import {SearchMenuComponent} from './infection/search-menu/search-menu.component';
import {MoveAnalsMenuComponent} from './infection/move-anals-menu/move-anals-menu.component';
import {MenuItemComponent} from './infection/search-menu/menu-item/menu-item.component';
import {SelectDurationDateComponent} from './infection/select-duration-date/select-duration-date.component';
import {AllMenuComponent} from './infection/all-menu/all-menu.component';
import {InfectionIndexComponent} from './infection/index/infection-index.component';

@NgModule({
  declarations: [
    AppComponent,
    CesiumDirective,
    LocaInfoComponent,
    TaskDialogComponent,
    TaskInsertComponent,
    SignUpComponent,
    SignInComponent,
    AlertComponent,
    LegendComponent,
    AllMenuComponent,
    SearchMenuComponent,
    MoveAnalsMenuComponent,
    MenuItemComponent,
    SelectDurationDateComponent,
    InfectionIndexComponent,
    DashboardIndexComponent,
    CardComponent,
    CardScheduleComponent,
    CardCrawlingComponent,
    MapCrawlingComponent,
    TableCrawlingComponent,
    SettingsComponent,
    InfectionSettingComponent,
    EnumToArrayPipe,
    InfectionIdxToValuePipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatListModule,
    MatDialogModule,
    MatOptionModule,
    MatSelectModule,
    BrowserAnimationsModule,
    MatToolbarModule,
    MatSnackBarModule,
    MatSidenavModule,
    MatButtonToggleModule,
    MatDatepickerModule,
    ReactiveFormsModule,
    FormsModule,
    MatNativeDateModule,
    MatMomentDateModule,
    MatCardModule,
    MatGridListModule,
    MatTableModule,
    MatPaginatorModule,
    MatTooltipModule,
    MatBottomSheetModule,
    MatRippleModule
  ],
  providers: [HttpConfigInterceptorService],
  bootstrap: [AppComponent],
})
export class AppModule { }

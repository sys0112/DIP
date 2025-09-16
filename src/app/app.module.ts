import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';

import {AppComponent} from './app.component';
import {HumidityComponent} from "./main/left-menu/environment/humidity/humidity.component";
import {TempComponent} from "./main/left-menu/environment/temp/temp.component";
import {TornadoComponent} from "./main/left-menu/environment/tornado/tornado.component";
import {WindComponent} from "./main/left-menu/environment/wind/wind.component";
import {ChartDetailComponent} from "./main/module/chart/chart-detail/chart-detail.component";
import {CesiumComponent} from "./cesium/cesium.component";
import {BottomComponent} from './main/quick-menu/bottom/bottom.component';
import {MapInformationComponent} from './main/quick-menu/map-information/map-information.component';
import {TopComponent} from './main/quick-menu/top/top.component';
import {MapStyleComponent} from './main/left-menu/map-style/map-style.component';
import {UserInformationComponent} from './main/left-menu/user-information/user-information.component';
import {EnvironmentComponent} from './main/left-menu/environment/environment.component';

import {ChattingModule} from "./main/module/chatting/chatting.module";
import {ChartModule} from "./main/module/chart/chart/chart.module";
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { DatePickerModule } from './components/common/date-picker/date-picker.module';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { environment } from '../environments/environment';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { LoginComponent } from './components/login/login.component';
import { CallbackComponent } from './components/callback/callback.component';
import { AuthCallbackComponent } from './auth-callback/auth-callback.component';
import { FloorComponent } from './floor/floor.component';
import { SewerpipeComponent } from './sewerpipe/sewerpipe.component';
import { GisComponent } from './gis/gis.component';
import { HomeComponent } from './home/home.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { ChungbukBuildingStatsComponent } from './chungbukbuildingstats/chungbukbuildingstats.component';
import { FloodStats2Component } from './flood-stats2/flood-stats2.component';
import { EmergencyContactsComponent } from './emergency-contacts/emergency-contacts.component';
import { CctvPageComponent } from './cctv-page/cctv-page.component';
import { DamInfoComponent } from './dem-info/dem-info.component';
import { UndergroundLocationSelectorComponent } from './underground-location-selector/underground-location-selector.component';
import { CctvPoiComponent } from './cctv-poi/cctv-poi.component';
import { PumpStationSelectorComponent } from './pump-station-selector/pump-station-selector.component';
import { RainfallForecastComponent } from './rainfall-forecast/rainfall-forecast.component';
import { RiverViewerComponent } from './river-viewer/river-viewer.component';
import { NotificationModalComponent } from './notification-modal/notification-modal.component';

import { PopupPumpAndSewerComponent } from './components/popup/water/pump-and-sewer/pump-and-sewer.component';
import { PopupStatisticsComponent } from './components/popup/water/statistics/statistics.component';
import { PopupUrbanfloodComponent } from './components/popup/water/urbanflood/urbanflood.component';
import { PopupFloodChartComponent } from './components/popup/water/regional-flood-chart/regional-flood-chart.component';
import { PopUpDamInfoComponent } from './components/popup/disaster/daminfo/daminfo.component';
import { PopupEmergencyContactsComponent } from './components/popup/common/emergency-contacts/emergency-contacts.component';
import { PopupCctvPoiComponent } from './components/popup/common/cctv-poi/cctv-poi.component';
import { PopUpDamStatusComponent } from './components/popup/disaster/damstatus/damstatus.component';
import { PopUpWaterResourceMapComponent } from './components/popup/disaster/water-resource-map-info/water-resource-map-info.component'
import { ModalEditEmergencyContactsComponent } from './components/popup/common/edit-emergency-contacts/edit-emergency-contacts.component'
import { SinkholeComponent } from './popup/disaster/sinkhole/sinkhole.component';
import { LandslideComponent } from './popup/disaster/landslide/landslide.component';

import { DamDataService } from './components/popup/disaster/services/dam-data.service';
import { MapSelectComponent } from './main/quick-menu/map-select/map-select.component';
import { MapLayerControlComponent } from './map-layer-control/map-layer-control.component';

// TranslateLoader 초기화 함수
export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, environment.basePath + '/assets/i18n/', '.json');
}
@NgModule({
  declarations: [
    AppComponent,
    HumidityComponent,
    TempComponent,
    TornadoComponent,
    WindComponent,
    ChartDetailComponent,
    CesiumComponent,
    BottomComponent,
    MapInformationComponent,
    TopComponent,
    MapStyleComponent,
    UserInformationComponent,
    EnvironmentComponent,
    LoginComponent,
    CallbackComponent,
    AuthCallbackComponent,
    FloorComponent,
    SewerpipeComponent,
    GisComponent,
    HomeComponent,
    ChungbukBuildingStatsComponent,
    FloodStats2Component,
    EmergencyContactsComponent,
    CctvPageComponent,
    DamInfoComponent,
    UndergroundLocationSelectorComponent,
    CctvPoiComponent,
    PumpStationSelectorComponent,
    RainfallForecastComponent,
    RiverViewerComponent,
    NotificationModalComponent,
    PopupPumpAndSewerComponent,
    PopupStatisticsComponent,
    PopupUrbanfloodComponent,
    PopUpDamInfoComponent,
    PopUpDamStatusComponent,
    PopupCctvPoiComponent,
    PopupEmergencyContactsComponent,
    PopupFloodChartComponent,
    PopUpWaterResourceMapComponent,
    ModalEditEmergencyContactsComponent,
    MapSelectComponent,
    MapLayerControlComponent,
    SinkholeComponent,
    LandslideComponent
  ],
  imports: [
    BrowserModule,
    ChartModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    HttpClientModule,
    ChattingModule,
    FormsModule,
    DatePickerModule,
    AppRoutingModule,
    NgxChartsModule,
    BrowserAnimationsModule
  ],
  providers: [DamDataService],
  bootstrap: [AppComponent]
})
export class AppModule { }

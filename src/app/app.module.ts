import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';

import {AppComponent} from './app.component';
import {SolarComponent} from "./main/left-menu/energe/solar/solar.component";
import {HumidityComponent} from "./main/left-menu/environment/humidity/humidity.component";
import {TempComponent} from "./main/left-menu/environment/temp/temp.component";
import {TornadoComponent} from "./main/left-menu/environment/tornado/tornado.component";
import {WindComponent} from "./main/left-menu/environment/wind/wind.component";
import {ApoplexyComponent} from "./main/left-menu/life/apoplexy/apoplexy.component";
import {ColdComponent} from "./main/left-menu/life/cold/cold.component";
import {ForecastComponent} from "./main/left-menu/life/forecast/forecast.component";
import {HeatDiseaseComponent} from "./main/left-menu/life/heat-disease/heat-disease.component";
import {LungDiseaseComponent} from "./main/left-menu/life/lung-disease/lung-disease.component";
import {PollenComponent} from "./main/left-menu/life/pollen/pollen.component";
import {ThunderStormComponent} from "./main/left-menu/life/thunder-storm/thunder-storm.component";
import {FoodPoisoningComponent} from "./main/left-menu/life/food-poisoning/food-poisoning.component";
import {FogComponent} from "./main/left-menu/transport/fog/fog.component";
import {FreezingComponent} from "./main/left-menu/transport/freezing/freezing.component";
import {ThunderStrokeComponent} from "./main/left-menu/transport/thunder-stroke/thunder-stroke.component";
import {RainfallComponent} from "./main/left-menu/transport/rainfall/rainfall.component";
import {SurfaceWaterComponent} from "./main/left-menu/transport/surface-water/surface-water.component";
import {RoadTemperatureComponent} from "./main/left-menu/transport/road-temperature/road-temperature.component";
import {ChartDetailComponent} from "./main/module/chart/chart-detail/chart-detail.component";
import {CesiumComponent} from "./cesium/cesium.component";
import {BottomComponent} from './main/quick-menu/bottom/bottom.component';
import {MapInformationComponent} from './main/quick-menu/map-information/map-information.component';
import {TopComponent} from './main/quick-menu/top/top.component';
import {MapStyleComponent} from './main/left-menu/map-style/map-style.component';
import {UserInformationComponent} from './main/left-menu/user-information/user-information.component';
import {EnergeComponent} from './main/left-menu/energe/energe.component';
import {EnvironmentComponent} from './main/left-menu/environment/environment.component';
import {LifeComponent} from './main/left-menu/life/life.component';
import {TransportComponent} from './main/left-menu/transport/transport.component';

import {ChattingModule} from "./main/module/chatting/chatting.module";
import {CctvModule} from "./main/module/cctv/cctv.module";
import {ChartModule} from "./main/module/chart/chart/chart.module";
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { DatePickerModule } from './components/common/date-picker/date-picker.module';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { environment } from '../environments/environment';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

// TranslateLoader 초기화 함수
export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, environment.basePath + '/assets/i18n/', '.json');
}
@NgModule({
  declarations: [
    AppComponent,
    SolarComponent,
    HumidityComponent,
    TempComponent,
    TornadoComponent,
    WindComponent,
    ApoplexyComponent,
    ColdComponent,
    FoodPoisoningComponent,
    ForecastComponent,
    HeatDiseaseComponent,
    LungDiseaseComponent,
    PollenComponent,
    ThunderStormComponent,
    FoodPoisoningComponent,
    FogComponent,
    FreezingComponent,
    ThunderStrokeComponent,
    RainfallComponent,
    SurfaceWaterComponent,
    RoadTemperatureComponent,
    ChartDetailComponent,
    CesiumComponent,
    BottomComponent,
    MapInformationComponent,
    TopComponent,
    MapStyleComponent,
    UserInformationComponent,
    EnergeComponent,
    EnvironmentComponent,
    LifeComponent,
    TransportComponent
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
    CctvModule,
    DatePickerModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

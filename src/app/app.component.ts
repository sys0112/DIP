import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import {CesiumService} from "./cesium/service/cesium.service";
import {CesiumComponent} from "./cesium/cesium.component";
import {DataShareService} from "./main/common-service/data-share.service";
import {CctvComponentData} from "./interface/cctv.interface";
import {AreaViewerLevel, CesiumBackgroundService} from "./cesium/service/cesium-background.service";
import {CesiumTileService} from "./cesium/service/cesium-tile.service";
import { AuthService } from './services/auth.service';

declare const Cesium: any;
declare const $:any;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent{
}

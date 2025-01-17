import { Component, ViewChild } from '@angular/core';
import { CesiumComponent } from '../cesium/cesium.component';
import { CesiumService } from '../cesium/service/cesium.service';
import { DataShareService } from '../main/common-service/data-share.service';
import { CesiumBackgroundService } from '../cesium/service/cesium-background.service';
import { CesiumTileService } from '../cesium/service/cesium-tile.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-sewerpipe',
  templateUrl: './sewerpipe.component.html',
  styleUrls: ['./sewerpipe.component.css']
})
export class SewerpipeComponent {
  @ViewChild(CesiumComponent) cesiumComponent: CesiumComponent | undefined;

  constructor(private cesiumService: CesiumService,
              private dataShareService: DataShareService,
              private cesiumBackgroundService: CesiumBackgroundService,
              private cesiumTileService: CesiumTileService,
              public authService: AuthService) { }


  title = 'Urban and City Flood AI Simulation Anti Disaster System';

  /** viewer 객체 **/
  viewer: any = undefined;
  subViewer: any = undefined;

  /** 빌딩 타일 객체 **/
  buildingTile: any = undefined;

  chartActive:boolean = true;
  chartDetailActive:boolean = true;

  /** 하단 높이, 각도 정보 **/
  cameraHeight: any = '';
  cameraAngle = '';

}

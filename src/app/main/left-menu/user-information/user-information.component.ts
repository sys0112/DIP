import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { AreaViewerLevel, CesiumBackgroundService } from '../../../cesium/service/cesium-background.service';
import { CesiumTileService } from '../../../cesium/service/cesium-tile.service';

declare const $:any;

@Component({
  selector: 'app-user-information',
  templateUrl: './user-information.component.html',
  styleUrls: ['./user-information.component.css']
})
export class UserInformationComponent {

  @Input() viewer: any;
  @Input() buildingTile: any;

  @ViewChild('areaCheckbox') areaCheckbox!: ElementRef;
  @ViewChild('riverCheckbox') riverCheckbox!: ElementRef;
  @ViewChild('roadCheckbox') roadCheckbox!: ElementRef;

  layerType: string = 'part';

  customLayerCheckBoxArray = [true, true, false];
  customLayerOpenStatus = false;

  tileBuildingStatus: boolean = true;
  tileTerrainStatus: boolean = false;

  constructor(private cesiumBackgroundService: CesiumBackgroundService,
              private cesiumTileService: CesiumTileService) {
    $(() => {
      $('.custom-h3').click(() => {
        $('.list-check').slideToggle('fast');
      });
    });
  }

  changeLayer(layerType: string) {
    this.layerType = layerType;
    if(layerType === 'none') {
      this.loadNone();
    }
    else if(layerType === 'part') {
      this.loadPart();
    }
    else if(layerType === 'all') {
      this.loadAll();
    }
    else if(layerType === 'custom') {
      // this.changeCustom();
    }
  }

  loadNone() {
    this.changeAllCheckbox(false, false, false);
    this.cesiumBackgroundService.clearArea(this.viewer);
    this.cesiumBackgroundService.clearRoad(this.viewer);
    this.cesiumBackgroundService.clearRiver(this.viewer);
  }

  loadPart() {
    this.changeAllCheckbox(true, true, false);
    this.cesiumBackgroundService.loadArea(this.viewer, AreaViewerLevel.HIGH);
    this.cesiumBackgroundService.loadRiver(this.viewer);
    this.cesiumBackgroundService.clearRoad(this.viewer);
  }

  loadAll() {
    this.changeAllCheckbox(true,true,true);
    this.cesiumBackgroundService.loadArea(this.viewer, AreaViewerLevel.HIGH);
    this.cesiumBackgroundService.loadRoad(this.viewer, AreaViewerLevel.HIGH);
    this.cesiumBackgroundService.loadRiver(this.viewer);
  }

  changeAllCheckbox(areaCheckbox:boolean, riverCheckbox:boolean, roadCheckbox:boolean) {
    this.customLayerCheckBoxArray = [areaCheckbox, riverCheckbox, roadCheckbox];
    this.areaCheckbox.nativeElement.checked = areaCheckbox;
    this.riverCheckbox.nativeElement.checked = riverCheckbox;
    this.roadCheckbox.nativeElement.checked = roadCheckbox;

  }

  onCheckboxChange(type:number, event:any) {
    if(event.target.tagName === 'INPUT') {
      this.customLayerCheckBoxArray[type] = event.target.checked;
      this.loadCheckboxLayer(type, event.target.checked);
    }
    else {
      event.target.lastChild.checked = !event.target.lastChild.checked;
      this.customLayerCheckBoxArray[type] = event.target.lastChild.checked;
      this.loadCheckboxLayer(type, event.target.lastChild.checked);
    }
  }

  loadCheckboxLayer(type:number, isShow: boolean) {
    if(type == 0 && isShow == true) {
      this.cesiumBackgroundService.loadArea(this.viewer, AreaViewerLevel.HIGH);
    }
    if(type == 0 && isShow == false) {
      this.cesiumBackgroundService.clearArea(this.viewer);
    }
    if(type == 1 && isShow == true) {
      this.cesiumBackgroundService.loadRiver(this.viewer);
    }
    if(type == 1 && isShow == false) {
      this.cesiumBackgroundService.clearRiver(this.viewer);
    }
    if(type == 2 && isShow == true) {
      this.cesiumBackgroundService.loadRoad(this.viewer, AreaViewerLevel.HIGH);
    }
    if(type == 2 && isShow == false) {
      this.cesiumBackgroundService.clearRoad(this.viewer);
    }
  }

  openCustom() {
    if(this.customLayerOpenStatus)
      this.customLayerOpenStatus = false;
    else
      this.customLayerOpenStatus = true;
  }

  load3DBuilding(tilesetBuildingStatus: boolean) {
    this.viewer.scene.primitives._primitives[0].show = tilesetBuildingStatus;
    this.tileBuildingStatus = tilesetBuildingStatus;
  }

  loadTerrain(tileTerrainStatus: boolean) {
    this.cesiumTileService.loadTerrain(this.viewer, tileTerrainStatus);
    this.tileTerrainStatus = tileTerrainStatus;
  }
}

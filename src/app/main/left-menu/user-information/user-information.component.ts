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

  constructor(private cesiumBackgroundService: CesiumBackgroundService,
              private cesiumTileService: CesiumTileService) {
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
    // this.cesiumBackgroundService.clearArea(this.viewer);
    this.cesiumBackgroundService.allHideArea(this.viewer);
  }

  loadPart() {
    this.changeAllCheckbox(true, true, false);
    this.cesiumBackgroundService.showArea(this.viewer, AreaViewerLevel.HIGH);
  }

  loadAll() {
    this.changeAllCheckbox(true,true,true);
    this.cesiumBackgroundService.loadArea(this.viewer, AreaViewerLevel.HIGH);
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
  loadCheckboxLayer(type: number, isShow: boolean) {
    switch(type) {
      case 0:
        if(isShow) {
          this.cesiumBackgroundService.loadArea(this.viewer, AreaViewerLevel.HIGH);
        } else {
          this.cesiumBackgroundService.clearArea(this.viewer);
        }
        break;
      case 1:
        if(isShow) {
          this.cesiumBackgroundService.loadRiver(this.viewer);
        } else {
          this.cesiumBackgroundService.clearRiver(this.viewer);
        }
        break;
      case 2:
        if(isShow) {
          this.cesiumBackgroundService.loadRoad(this.viewer, AreaViewerLevel.HIGH);
        } else {
          this.cesiumBackgroundService.clearRoad(this.viewer);
        }
        break;
    }
  }

  openCustom() {
    $('.list-check').slideToggle('fast');
    if(this.customLayerOpenStatus)
      this.customLayerOpenStatus = false;
    else
      this.customLayerOpenStatus = true;
  }
}

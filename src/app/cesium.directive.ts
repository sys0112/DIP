import {Directive, ElementRef, OnInit} from '@angular/core';
import { Viewer } from 'cesium';
import {ViewerService} from "./viewer.service";

declare const Cesium: any;

@Directive({
  selector: '[appCesium]',
  exportAs: 'cesium'
})
export class CesiumDirective implements OnInit{

  constructor(private el: ElementRef, private viewerSvc: ViewerService) { }
  public viewer: any;
  ngOnInit(): void {
    Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiI4ZmIxNTRkMy00YWU4LTRiODctODkzMC00ZDE4N2UyZWQ0YzkiLCJpZCI6MTUxODYsInNjb3BlcyI6WyJhc3IiLCJnYyJdLCJpYXQiOjE1NjczODg1NDB9.Yl8W8hD0iYODJSKydBq6IDDjmND45lnxD_nHIqqHCKI';

    this.viewer = new Cesium.Viewer(this.el.nativeElement, {
      // terrainProvider: new Cesium.CesiumTerrainProvider({
      //   url: Cesium.IonResource.fromAssetId(1),
      // }),
      timeline : false,
      animation : false,
      homeButton: false,
      geocoder: false,
      selectionIndicator : false,
      navigationHelpButton : false,
      infoBox : false,
      sceneModePicker: false,
      shadows: false,
      navigationInstructionsInitiallyVisible : false,
      baseLayerPicker : false
    });
    // const tileset = this.viewer.scene.primitives.add(
    //   await Cesium.Cesium3DTileset.fromIonAssetId(2275207),
    // );

    this.viewer.scene.primitives.add(
      new Cesium.Cesium3DTileset({
        url: Cesium.IonResource.fromAssetId(2275207),
      })
    );
    this.viewerSvc.viewer = this.viewer;
    this.viewer.screenSpaceEventHandler.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_DOUBLE_CLICK);
  }

}

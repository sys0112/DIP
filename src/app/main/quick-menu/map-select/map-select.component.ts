import { Component, Input } from '@angular/core';
import { environment } from '../../../../environments/environment';

interface MapLayer {
  layer: string;
  tileType: string;
  displayName: string;
}

declare const Cesium: any;

@Component({
  selector: 'app-map-select',
  templateUrl: './map-select.component.html',
  styleUrls: ['./map-select.component.css']
})
export class MapSelectComponent {
  @Input() viewer: any;
  @Input() vworldKey= environment.vworldAPIKey;

  isVisible = true;
  layers: MapLayer[] = [
    { layer: 'Base', tileType: 'png', displayName: '기본지도' },
    // { layer: 'gray', tileType: 'png', displayName: '회색지도' },
    { layer: 'midnight', tileType: 'png', displayName: '야간지도' },
    // { layer: 'Hybrid', tileType: 'png', displayName: '하이브리드' },
    { layer: 'Satellite', tileType: 'jpeg', displayName: '위성지도' }
  ];

  selectedLayer: MapLayer = this.layers[0];

  constructor() {}

  ngOnInit() {
    this.initializeLayer();
  }

  initializeLayer() {
    this.updateImageryProvider(this.selectedLayer);
  }

  changeLayer(layer: MapLayer) {
    this.selectedLayer = layer;
    this.updateImageryProvider(layer);
  }

  private updateImageryProvider(layer: MapLayer) {
    if (!this.viewer || !this.vworldKey) return;

    const imageryProvider = new Cesium.WebMapTileServiceImageryProvider({
      url: `https://api.vworld.kr/req/wmts/1.0.0/${this.vworldKey}/${layer.layer}/{TileMatrix}/{TileRow}/{TileCol}.${layer.tileType}`,
      layer: layer.layer,
      style: 'default',
      maximumLevel: 19,
      credit: new Cesium.Credit('VWorld Korea')
    });

    // Remove existing imagery layers
    this.viewer.imageryLayers.removeAll();
    // Add new imagery layer
    this.viewer.imageryLayers.addImageryProvider(imageryProvider);
  }

  toggleVisibility() {
    this.isVisible = !this.isVisible;
  }

}

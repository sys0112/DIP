import {Injectable} from '@angular/core';

declare const Cesium: any;

@Injectable({
  providedIn: 'root'
})
export class CesiumLayerService {

  constructor() { }

  setUp2DMapLayer(viewer: any) {

    let openStreetMapImageryProvider = new Cesium.OpenStreetMapImageryProvider({
      url : 'https://a.tile.openstreetmap.org'
    });

    // @ts-ignore
    openStreetMapImageryProvider.name = '2dMapLayer';
    if(!viewer.imageryLayers.get(1)) {
      viewer.imageryLayers.addImageryProvider(openStreetMapImageryProvider);
    }
  }

  setUp3DMapLayer(viewer: any) {
    if(viewer.imageryLayers.get(1)) {
      let layer = viewer.imageryLayers.get(1);
      viewer.imageryLayers.remove(layer);
    }
  }
}

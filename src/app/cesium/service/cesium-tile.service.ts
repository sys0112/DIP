import {Injectable} from '@angular/core';
declare const Cesium: any;


@Injectable({
  providedIn: 'root'
})
export class CesiumTileService {


  // arcGisProvider = new Cesium.ArcGISTiledElevationTerrainProvider({
  //   url:
  //     "https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer",
  // });

  constructor() { }

  load3DBuildingTile(viewer: any) {
    return viewer.scene.primitives.add(Cesium.createOsmBuildings());
  }

  loadTerrain(viewer: any, show: boolean) {
    /**
     * Ion 기본 지형 가져올때의 예시 코드 (20201202 정상작동 확인됨)
     * 지형 사용에 대한 트래픽 용량 제한이 있음
     * 실 서비스를 위해 Commercial 요금제 이상 사용 필요 (https://cesium.com/pricing/)
     * 빠른 로딩 속도 제공 확인
     *
     * 인증키 필요 여부 : Ion.defaultAccessToken 필요
     * availability 속성 지원 : Yes (지형 공급자가 availability 속성 정의)
     */
    // let terrainProvider = Cesium.createWorldTerrain();
    console.log(show);

    if(show) {
      //옵션 변경 예시 코드 (20201202 정상작동 확인됨)
      let terrainProvider = Cesium.createWorldTerrain({
        requestWaterMask : true, //수면에 파도효과
        requestVertexNormals : true //경사 명암효과
      });
      // let terrainProvider = new Cesium.ArcGISTiledElevationTerrainProvider({
      //   url: 'https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer'
      // })
      viewer.terrainProvider = terrainProvider;
    }
    else {
      let terrainProvider = Cesium.createWorldTerrain();
      viewer.terrainProvider = terrainProvider;
    }

  }
}

import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface RiverFeature {
  type: string;
  properties: {
    NRIVCD?: string;
    NRIVNM?: string;
    [key: string]: any;
  };
  geometry: {
    type: string;
    coordinates: number[][][];
  };
}

interface RiverData {
  type: string;
  name: string;
  features: RiverFeature[];
}

declare const Cesium: any;

@Component({
  selector: 'app-river-viewer',
  templateUrl: './river-viewer.component.html',
  styleUrls: ['./river-viewer.component.css']
})
export class RiverViewerComponent implements OnDestroy {
  @Input() viewer: any;

  riverTypes = [
    { name: '하천 선택', value: '' },
    { name: '국가하천', value: 'national', url: '/assets/data/river/national_river.geojson', color: Cesium.Color.BLUE },
    { name: '지방1급하천', value: 'regional1', url: '/assets/data/river/national_river_class1.geojson', color: Cesium.Color.LIGHTSKYBLUE },
    { name: '지방2급하천', value: 'regional2', url: '/assets/data/river/national_river_class2.geojson', color: Cesium.Color.LIGHTSTEELBLUE }
  ];

  private currentDataSource: any = null;
  selectedRiver: string = '';

  constructor(private http: HttpClient) {}

  async onRiverChange() {
    // 이전 데이터 제거
    this.clearCurrentData();

    if (!this.selectedRiver) return;

    // 선택된 하천 정보 가져오기
    const selectedRiverType = this.riverTypes.find(r => r.value === this.selectedRiver);
    if (!selectedRiverType) return;

    try {
      const data = await this.http.get(selectedRiverType.url).toPromise();
      const dataSource = await Cesium.GeoJsonDataSource.load(data, {
        stroke: selectedRiverType.color,
        strokeWidth: 2,
        fill: selectedRiverType.color.withAlpha(0.3)
      });

      this.currentDataSource = dataSource;
      this.viewer.dataSources.add(dataSource);
      this.viewer.flyTo(dataSource);

    } catch (error) {
      console.error(`Error loading ${selectedRiverType.name}:`, error);
    }
  }

  private clearCurrentData() {
    if (this.currentDataSource) {
      this.viewer.dataSources.remove(this.currentDataSource);
      this.currentDataSource = null;
    }
  }

  ngOnDestroy() {
    this.clearCurrentData();
  }
}

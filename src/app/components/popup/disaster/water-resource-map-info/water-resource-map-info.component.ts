import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { GlobalEvtService } from 'src/app/global-evt.service';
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
  selector: 'app-water-resource-popup',
  templateUrl: './water-resource-map-info.component.html',
  styleUrls: ['./water-resource-map-info.component.css']
})

export class PopUpWaterResourceMapComponent implements OnDestroy, OnInit {
  @Input() viewer: any;

  riverTypes = [
    // { name: '하천 선택', value: '' },
    { name: '국가하천', value: 'national', url: '/calamityDept/assets/data/river/national_river.geojson', color: Cesium.Color.BLUE },
    { name: '지방1급하천', value: 'regional1', url: '/calamityDept/assets/data/river/national_river_class1.geojson', color: Cesium.Color.GREEN },
    { name: '지방2급하천', value: 'regional2', url: '/calamityDept/assets/data/river/national_river_class2.geojson', color: Cesium.Color.RED }
  ];

  selectedRivers: { [key: string]: boolean } = {
    national: false,
    regional1: false,
    regional2: false
  };

  ngOnInit() {
    this.globalEvtSvc.DeptNameEvt.subscribe((evt) => {
      this.isPopupVisible = (evt == 'calamityDept');
    })
  }

  private dataSources: { [key: string]: any } = {};

  constructor(
    private http: HttpClient,
    public globalEvtSvc: GlobalEvtService,
  ) { }

  isPopupVisible: boolean = false;

  async toggleRiver(riverValue: string) {
    // 현재 상태를 반전
    this.selectedRivers[riverValue] = !this.selectedRivers[riverValue];

    if (this.selectedRivers[riverValue]) {
      // 선택된 경우 하천 데이터 로드
      const river = this.riverTypes.find(r => r.value === riverValue);
      await this.loadRiver(river);
    } else {
      // 선택 해제된 경우 하천 데이터 제거
      this.removeRiver(riverValue);
    }
  }

  private async loadRiver(river: any) {
    try {
      const data = await this.http.get(river.url).toPromise();
      const dataSource = await Cesium.GeoJsonDataSource.load(data, {
        stroke: river.color,
        strokeWidth: 2,
        fill: river.color.withAlpha(0.3)
      });
      this.dataSources[river.value] = dataSource;
      this.viewer.dataSources.add(dataSource);
      // this.viewer.flyTo(dataSource);
    } catch (error) {
      console.error(`Error loading ${river.name}:`, error);
    }
  }

  private removeRiver(riverValue: string) {
    if (this.dataSources[riverValue]) {
      this.viewer.dataSources.remove(this.dataSources[riverValue]);
      delete this.dataSources[riverValue];
    }
  }

  showStatsPopup() {
    this.isPopupVisible = !this.isPopupVisible;
  }

  ngOnDestroy() {
    Object.values(this.dataSources).forEach(dataSource => {
      this.viewer.dataSources.remove(dataSource);
    });
    this.dataSources = {};
  }

  closeModal(event: MouseEvent) {
    if (
      (event.target as HTMLElement).classList.contains('close-button')
    ) {
      this.isPopupVisible = false;
    }
  }
}



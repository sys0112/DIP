import { Component, OnInit, Input, OnDestroy } from '@angular/core';
import { AreaViewerLevel, CesiumBackgroundService } from "../../../../cesium/service/cesium-background.service";
import { CesiumTileService } from "../../../../cesium/service/cesium-tile.service";
import { environment } from '../../../../../environments/environment';
import { GlobalEvtService, analyzeFlood } from '../../../../global-evt.service';
import { delay } from 'rxjs/operators';
import { of } from 'rxjs'
import { RainfallForecastService } from '../../../../rainfall-forecast/rainfall-forecast.service';

declare const $: any;
declare const Cesium: any;

interface GeoJSONFeature {
    type: string;
    geometry: {
        type: string;
        coordinates: number[][];
    };
    properties: {
        id: null;
        경로명: string;
    };
}

interface RegionBounds {
    [key: string]: {
        west: number;
        south: number;
        east: number;
        north: number;
    }
}



const REGION_BOUNDS: RegionBounds = {
    'cheongju_seowon': {
        west: 127.3884,
        south: 36.4973,
        east: 127.4884,
        north: 36.5973
    },
    'chungju': {
        west: 127.7243,
        south: 36.8227,
        east: 128.1143,
        north: 37.2414
    },
    'cheongju_sangdang': {
        west: 127.5350,
        south: 36.5421,
        east: 127.6350,
        north: 36.6421
    },
    'yeongdong': {
        west: 127.6043,
        south: 36.0688,
        east: 127.9843,
        north: 36.3714
    },
    'cheongju_cheongwon': {
        west: 127.4413,
        south: 36.6706,
        east: 127.5413,
        north: 36.7706
    },
    'boeun': {
        west: 127.5043,
        south: 36.3614,
        east: 127.8143,
        north: 36.6014
    },
    'goesan': {
        west: 127.5743,
        south: 36.5614,
        east: 127.9943,
        north: 36.8914
    },
    'jecheon': {
        west: 127.8443,
        south: 36.8314,
        east: 128.1843,
        north: 37.2714
    },
    'cheongju_heungdeok': {
        west: 127.3193,
        south: 36.5970,
        east: 127.4193,
        north: 36.6970
    },
    'jeungpyeong': {
        west: 127.5243,
        south: 36.7514,
        east: 127.6243,
        north: 36.9114
    },
    'okcheon': {
        west: 127.4825,
        south: 36.1688,
        east: 127.8939,
        north: 36.4478
    },
    'danyang': {
        west: 128.1443,
        south: 36.8214,
        east: 128.4843,
        north: 37.1914
    },
    'eumseong': {
        west: 127.3443,
        south: 36.8914,
        east: 127.6443,
        north: 37.2114
    },
    'ph': {
        west: 129.394580,
        south: 35.949875,
        east: 129.428619,
        north: 36.000483
    }
};

// location.interface.ts
export interface Location {
  name: string;
  value: string;
  type: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

interface FloodLayer {
    layer_name: string;
    store_name: string;
    duration: number;
    rainfall: number;
    time_step: string;
    admin_area_name: string;
    admin_area_eng_name: string;
}

@Component({
    selector: 'app-popup-urbanflood',
    templateUrl: './urbanflood.component.html',
    styleUrls: ['./urbanflood.component.css']
})

export class PopupUrbanfloodComponent implements OnInit, OnDestroy {
    @Input() viewer: any;
    isPopupVisible: boolean = false;


    durations = [30, 60, 90, 120];
    rainfalls = [1, 5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200];
    // '0000' ~ '0143'
    times = []
    selectedLocation: string = '';
    wmsLayers: any = [];

    activeLayer: string | null = null;
    currentDataSource: any = null;
    selectedDuration: number = 30;
    selectedRainfall: number = 10;
    selectedTime: string = '';

    constructor(
        public globalEvtSvc: GlobalEvtService,
        private rainfallService: RainfallForecastService,) {
      const numbers1 = [];
      for (let i = 0; i <= 143; i++) {
        this.times.push(i.toString().padStart(4, '0'));
      }
    }

    locations: Location[] = [
    //   {
    //     name: '옥천군',
    //     value: 'okcheon',
    //     type: 'wms',
    //     coordinates: {
    //       lat: 36.30355,
    //       lng: 127.5736333
    //     }
    //   },
    //   {
    //     name: '괴산군',
    //     value: 'goesan',
    //     type: 'wms',
    //     coordinates: {
    //       lat: 36.81243056,
    //       lng: 127.7888306
    //     }
    //   },
    //   {
    //     name: '단양군',
    //     value: 'danyang',
    //     type: 'wms',
    //     coordinates: {
    //       lat: 36.98178056,
    //       lng: 128.3678417
    //     }
    //   },
    //   {
    //     name: '보은군',
    //     value: 'boeun',
    //     type: 'wms',
    //     coordinates: {
    //       lat: 36.48653333,
    //       lng: 127.7316083
    //     }
    //   },
    //   {
    //     name: '영동군',
    //     value: 'yeongdong',
    //     type: 'wms',
    //     coordinates: {
    //       lat: 36.17205833,
    //       lng: 127.7856111
    //     }
    //   },
    //   {
    //     name: '음성군',
    //     value: 'eumseong',
    //     type: 'wms',
    //     coordinates: {
    //       lat: 36.93740556,
    //       lng: 127.6926222
    //     }
    //   },
    //   {
    //     name: '제천시',
    //     value: 'jecheon',
    //     type: 'wms',
    //     coordinates: {
    //       lat: 37.12976944,
    //       lng: 128.1931528
    //     }
    //   },
    //   {
    //     name: '증평군',
    //     value: 'jeungpyeong',
    //     type: 'wms',
    //     coordinates: {
    //       lat: 36.78218056,
    //       lng: 127.5832889
    //     }
    //   },
    //   {
    //     name: '충주시',
    //     value: 'chungju',
    //     type: 'wms',
    //     coordinates: {
    //       lat: 36.98818056,
    //       lng: 127.9281444
    //     }
    //   },
    //   {
    //     name: '청주시 상당구',
    //     value: 'cheongju_sangdang',
    //     type: 'wms',
    //     coordinates: {
    //       lat: 36.59214948466195,
    //       lng: 127.58496639095107,
    //     }
    //   },
    //   {
    //     name: '청주시 서원구',
    //     value: 'cheongju_seowon',
    //     type: 'wms',
    //     coordinates: {
    //       lat: 36.54729420347243,
    //       lng: 127.43841386154526,
    //     }
    //   },
    //   {
    //     name: '청주시 흥덕구',
    //     value: 'cheongju_heungdeok',
    //     type: 'wms',
    //     coordinates: {
    //       lat: 36.64697078179165,
    //       lng: 127.36927581806763,
    //     }
    //   },
    //   {
    //     name: '청주시 청원구',
    //     value: 'cheongju_cheongwon',
    //     type: 'wms',
    //     coordinates: {
    //       lat: 36.72057011797696,
    //       lng: 127.4913119762709,
    //     }
    //   },
      {
        name: '포항시(힌남노)',
        value: 'ph',
        type: 'wms',
        coordinates: {
          lat: 36.72057011797696,
          lng: 127.4913119762709,
        }
      },

    ];
    availableLayers: FloodLayer[] = [
        {
            "layer_name": "flood_sim_okcheon_60_120_max",
            "store_name": "okcheon_60_120",
            "duration": 60,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_30_160_max",
            "store_name": "okcheon_30_160",
            "duration": 30,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_90_200_max",
            "store_name": "okcheon_90_200",
            "duration": 90,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_30_90_max",
            "store_name": "okcheon_30_90",
            "duration": 30,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_30_30_max",
            "store_name": "okcheon_30_30",
            "duration": 30,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_60_110_max",
            "store_name": "okcheon_60_110",
            "duration": 60,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_120_130_max",
            "store_name": "okcheon_120_130",
            "duration": 120,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_120_90_max",
            "store_name": "okcheon_120_90",
            "duration": 120,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_90_140_max",
            "store_name": "okcheon_90_140",
            "duration": 90,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_120_30_max",
            "store_name": "okcheon_120_30",
            "duration": 120,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_120_190_max",
            "store_name": "okcheon_120_190",
            "duration": 120,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_60_50_max",
            "store_name": "okcheon_60_50",
            "duration": 60,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_90_70_max",
            "store_name": "okcheon_90_70",
            "duration": 90,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_120_100_max",
            "store_name": "okcheon_120_100",
            "duration": 120,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_90_170_max",
            "store_name": "okcheon_90_170",
            "duration": 90,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_90_40_max",
            "store_name": "okcheon_90_40",
            "duration": 90,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_60_60_max",
            "store_name": "okcheon_60_60",
            "duration": 60,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_90_190_max",
            "store_name": "okcheon_90_190",
            "duration": 90,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_60_80_max",
            "store_name": "okcheon_60_80",
            "duration": 60,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_120_140_max",
            "store_name": "okcheon_120_140",
            "duration": 120,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_60_20_max",
            "store_name": "okcheon_60_20",
            "duration": 60,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_90_130_max",
            "store_name": "okcheon_90_130",
            "duration": 90,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_120_40_max",
            "store_name": "okcheon_120_40",
            "duration": 120,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_120_170_max",
            "store_name": "okcheon_120_170",
            "duration": 120,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_90_90_max",
            "store_name": "okcheon_90_90",
            "duration": 90,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_90_30_max",
            "store_name": "okcheon_90_30",
            "duration": 90,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_60_10_max",
            "store_name": "okcheon_60_10",
            "duration": 60,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_90_100_max",
            "store_name": "okcheon_90_100",
            "duration": 90,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_120_70_max",
            "store_name": "okcheon_120_70",
            "duration": 120,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_30_120_max",
            "store_name": "okcheon_30_120",
            "duration": 30,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_30_180_max",
            "store_name": "okcheon_30_180",
            "duration": 30,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_30_70_max",
            "store_name": "okcheon_30_70",
            "duration": 30,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_60_150_max",
            "store_name": "okcheon_60_150",
            "duration": 60,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_30_110_max",
            "store_name": "okcheon_30_110",
            "duration": 30,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_120_200_max",
            "store_name": "okcheon_120_200",
            "duration": 120,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_30_40_max",
            "store_name": "okcheon_30_40",
            "duration": 30,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_60_160_max",
            "store_name": "okcheon_60_160",
            "duration": 60,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_30_100_max",
            "store_name": "okcheon_30_100",
            "duration": 30,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_60_170_max",
            "store_name": "okcheon_60_170",
            "duration": 60,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_30_50_max",
            "store_name": "okcheon_30_50",
            "duration": 30,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_30_130_max",
            "store_name": "okcheon_30_130",
            "duration": 30,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_30_190_max",
            "store_name": "okcheon_30_190",
            "duration": 30,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_60_140_max",
            "store_name": "okcheon_60_140",
            "duration": 60,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_30_60_max",
            "store_name": "okcheon_30_60",
            "duration": 30,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_60_200_max",
            "store_name": "okcheon_60_200",
            "duration": 60,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_120_160_max",
            "store_name": "okcheon_120_160",
            "duration": 120,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_90_80_max",
            "store_name": "okcheon_90_80",
            "duration": 90,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_90_20_max",
            "store_name": "okcheon_90_20",
            "duration": 90,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_120_60_max",
            "store_name": "okcheon_120_60",
            "duration": 120,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_90_110_max",
            "store_name": "okcheon_90_110",
            "duration": 90,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_90_180_max",
            "store_name": "okcheon_90_180",
            "duration": 90,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_120_150_max",
            "store_name": "okcheon_120_150",
            "duration": 120,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_60_90_max",
            "store_name": "okcheon_60_90",
            "duration": 60,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_60_30_max",
            "store_name": "okcheon_60_30",
            "duration": 60,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_90_10_max",
            "store_name": "okcheon_90_10",
            "duration": 90,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_120_50_max",
            "store_name": "okcheon_120_50",
            "duration": 120,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_90_120_max",
            "store_name": "okcheon_90_120",
            "duration": 90,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_120_110_max",
            "store_name": "okcheon_120_110",
            "duration": 120,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_120_10_max",
            "store_name": "okcheon_120_10",
            "duration": 120,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_90_160_max",
            "store_name": "okcheon_90_160",
            "duration": 90,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_30_200_max",
            "store_name": "okcheon_30_200",
            "duration": 30,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_90_50_max",
            "store_name": "okcheon_90_50",
            "duration": 90,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_60_70_max",
            "store_name": "okcheon_60_70",
            "duration": 60,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_120_120_max",
            "store_name": "okcheon_120_120",
            "duration": 120,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_120_80_max",
            "store_name": "okcheon_120_80",
            "duration": 120,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_120_20_max",
            "store_name": "okcheon_120_20",
            "duration": 120,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_90_150_max",
            "store_name": "okcheon_90_150",
            "duration": 90,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_60_40_max",
            "store_name": "okcheon_60_40",
            "duration": 60,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_120_180_max",
            "store_name": "okcheon_120_180",
            "duration": 120,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_90_60_max",
            "store_name": "okcheon_90_60",
            "duration": 90,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_30_170_max",
            "store_name": "okcheon_30_170",
            "duration": 30,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_30_80_max",
            "store_name": "okcheon_30_80",
            "duration": 30,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_60_100_max",
            "store_name": "okcheon_60_100",
            "duration": 60,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_30_20_max",
            "store_name": "okcheon_30_20",
            "duration": 30,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_30_140_max",
            "store_name": "okcheon_30_140",
            "duration": 30,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_60_190_max",
            "store_name": "okcheon_60_190",
            "duration": 60,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_60_130_max",
            "store_name": "okcheon_60_130",
            "duration": 60,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_okcheon_30_10_max",
            "store_name": "okcheon_30_10",
            "duration": 30,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "옥천군",
            "admin_area_eng_name": "okcheon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_30_150_max",
            "store_name": "cheongju_seowon_30_150",
            "duration": 30,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_60_180_max",
            "store_name": "cheongju_seowon_60_180",
            "duration": 60,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_60_120_max",
            "store_name": "cheongju_seowon_60_120",
            "duration": 60,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_30_160_max",
            "store_name": "cheongju_seowon_30_160",
            "duration": 30,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_90_200_max",
            "store_name": "cheongju_seowon_90_200",
            "duration": 90,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_30_90_max",
            "store_name": "cheongju_seowon_30_90",
            "duration": 30,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_30_30_max",
            "store_name": "cheongju_seowon_30_30",
            "duration": 30,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_60_110_max",
            "store_name": "cheongju_seowon_60_110",
            "duration": 60,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_120_130_max",
            "store_name": "cheongju_seowon_120_130",
            "duration": 120,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_120_90_max",
            "store_name": "cheongju_seowon_120_90",
            "duration": 120,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_90_140_max",
            "store_name": "cheongju_seowon_90_140",
            "duration": 90,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_120_30_max",
            "store_name": "cheongju_seowon_120_30",
            "duration": 120,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_120_190_max",
            "store_name": "cheongju_seowon_120_190",
            "duration": 120,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_60_50_max",
            "store_name": "cheongju_seowon_60_50",
            "duration": 60,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_90_70_max",
            "store_name": "cheongju_seowon_90_70",
            "duration": 90,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_120_100_max",
            "store_name": "cheongju_seowon_120_100",
            "duration": 120,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_90_170_max",
            "store_name": "cheongju_seowon_90_170",
            "duration": 90,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_90_40_max",
            "store_name": "cheongju_seowon_90_40",
            "duration": 90,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_60_60_max",
            "store_name": "cheongju_seowon_60_60",
            "duration": 60,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_90_190_max",
            "store_name": "cheongju_seowon_90_190",
            "duration": 90,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_60_80_max",
            "store_name": "cheongju_seowon_60_80",
            "duration": 60,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_120_140_max",
            "store_name": "cheongju_seowon_120_140",
            "duration": 120,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_60_20_max",
            "store_name": "cheongju_seowon_60_20",
            "duration": 60,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_90_130_max",
            "store_name": "cheongju_seowon_90_130",
            "duration": 90,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_120_40_max",
            "store_name": "cheongju_seowon_120_40",
            "duration": 120,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_120_170_max",
            "store_name": "cheongju_seowon_120_170",
            "duration": 120,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_90_90_max",
            "store_name": "cheongju_seowon_90_90",
            "duration": 90,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_90_30_max",
            "store_name": "cheongju_seowon_90_30",
            "duration": 90,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_60_10_max",
            "store_name": "cheongju_seowon_60_10",
            "duration": 60,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_90_100_max",
            "store_name": "cheongju_seowon_90_100",
            "duration": 90,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_120_70_max",
            "store_name": "cheongju_seowon_120_70",
            "duration": 120,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_30_120_max",
            "store_name": "cheongju_seowon_30_120",
            "duration": 30,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_30_180_max",
            "store_name": "cheongju_seowon_30_180",
            "duration": 30,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_30_70_max",
            "store_name": "cheongju_seowon_30_70",
            "duration": 30,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_60_150_max",
            "store_name": "cheongju_seowon_60_150",
            "duration": 60,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_30_110_max",
            "store_name": "cheongju_seowon_30_110",
            "duration": 30,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_120_200_max",
            "store_name": "cheongju_seowon_120_200",
            "duration": 120,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_30_40_max",
            "store_name": "cheongju_seowon_30_40",
            "duration": 30,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_60_160_max",
            "store_name": "cheongju_seowon_60_160",
            "duration": 60,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_30_100_max",
            "store_name": "cheongju_seowon_30_100",
            "duration": 30,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_60_170_max",
            "store_name": "cheongju_seowon_60_170",
            "duration": 60,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_30_50_max",
            "store_name": "cheongju_seowon_30_50",
            "duration": 30,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_30_130_max",
            "store_name": "cheongju_seowon_30_130",
            "duration": 30,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_30_190_max",
            "store_name": "cheongju_seowon_30_190",
            "duration": 30,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_60_140_max",
            "store_name": "cheongju_seowon_60_140",
            "duration": 60,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_30_60_max",
            "store_name": "cheongju_seowon_30_60",
            "duration": 30,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_60_200_max",
            "store_name": "cheongju_seowon_60_200",
            "duration": 60,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_120_160_max",
            "store_name": "cheongju_seowon_120_160",
            "duration": 120,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_90_80_max",
            "store_name": "cheongju_seowon_90_80",
            "duration": 90,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_90_20_max",
            "store_name": "cheongju_seowon_90_20",
            "duration": 90,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_120_60_max",
            "store_name": "cheongju_seowon_120_60",
            "duration": 120,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_90_110_max",
            "store_name": "cheongju_seowon_90_110",
            "duration": 90,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_90_180_max",
            "store_name": "cheongju_seowon_90_180",
            "duration": 90,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_120_150_max",
            "store_name": "cheongju_seowon_120_150",
            "duration": 120,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_60_90_max",
            "store_name": "cheongju_seowon_60_90",
            "duration": 60,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_60_30_max",
            "store_name": "cheongju_seowon_60_30",
            "duration": 60,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_90_10_max",
            "store_name": "cheongju_seowon_90_10",
            "duration": 90,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_120_50_max",
            "store_name": "cheongju_seowon_120_50",
            "duration": 120,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_90_120_max",
            "store_name": "cheongju_seowon_90_120",
            "duration": 90,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_120_110_max",
            "store_name": "cheongju_seowon_120_110",
            "duration": 120,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_120_10_max",
            "store_name": "cheongju_seowon_120_10",
            "duration": 120,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_90_160_max",
            "store_name": "cheongju_seowon_90_160",
            "duration": 90,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_30_200_max",
            "store_name": "cheongju_seowon_30_200",
            "duration": 30,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_90_50_max",
            "store_name": "cheongju_seowon_90_50",
            "duration": 90,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_60_70_max",
            "store_name": "cheongju_seowon_60_70",
            "duration": 60,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_120_120_max",
            "store_name": "cheongju_seowon_120_120",
            "duration": 120,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_120_80_max",
            "store_name": "cheongju_seowon_120_80",
            "duration": 120,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_120_20_max",
            "store_name": "cheongju_seowon_120_20",
            "duration": 120,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_90_150_max",
            "store_name": "cheongju_seowon_90_150",
            "duration": 90,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_60_40_max",
            "store_name": "cheongju_seowon_60_40",
            "duration": 60,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_120_180_max",
            "store_name": "cheongju_seowon_120_180",
            "duration": 120,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_90_60_max",
            "store_name": "cheongju_seowon_90_60",
            "duration": 90,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_30_170_max",
            "store_name": "cheongju_seowon_30_170",
            "duration": 30,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_30_80_max",
            "store_name": "cheongju_seowon_30_80",
            "duration": 30,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_60_100_max",
            "store_name": "cheongju_seowon_60_100",
            "duration": 60,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_30_20_max",
            "store_name": "cheongju_seowon_30_20",
            "duration": 30,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_30_140_max",
            "store_name": "cheongju_seowon_30_140",
            "duration": 30,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_60_190_max",
            "store_name": "cheongju_seowon_60_190",
            "duration": 60,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_60_130_max",
            "store_name": "cheongju_seowon_60_130",
            "duration": 60,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_cheongju_seowon_30_10_max",
            "store_name": "cheongju_seowon_30_10",
            "duration": 30,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "청주시 서원구",
            "admin_area_eng_name": "cheongju_seowon"
        },
        {
            "layer_name": "flood_sim_goesan_30_150_max",
            "store_name": "goesan_30_150",
            "duration": 30,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_60_180_max",
            "store_name": "goesan_60_180",
            "duration": 60,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_60_120_max",
            "store_name": "goesan_60_120",
            "duration": 60,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_30_160_max",
            "store_name": "goesan_30_160",
            "duration": 30,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_90_200_max",
            "store_name": "goesan_90_200",
            "duration": 90,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_30_90_max",
            "store_name": "goesan_30_90",
            "duration": 30,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_30_30_max",
            "store_name": "goesan_30_30",
            "duration": 30,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_60_110_max",
            "store_name": "goesan_60_110",
            "duration": 60,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_120_130_max",
            "store_name": "goesan_120_130",
            "duration": 120,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_120_90_max",
            "store_name": "goesan_120_90",
            "duration": 120,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_90_140_max",
            "store_name": "goesan_90_140",
            "duration": 90,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_120_30_max",
            "store_name": "goesan_120_30",
            "duration": 120,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_120_190_max",
            "store_name": "goesan_120_190",
            "duration": 120,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_60_50_max",
            "store_name": "goesan_60_50",
            "duration": 60,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_90_70_max",
            "store_name": "goesan_90_70",
            "duration": 90,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_120_100_max",
            "store_name": "goesan_120_100",
            "duration": 120,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_90_170_max",
            "store_name": "goesan_90_170",
            "duration": 90,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_90_40_max",
            "store_name": "goesan_90_40",
            "duration": 90,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_60_60_max",
            "store_name": "goesan_60_60",
            "duration": 60,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_90_190_max",
            "store_name": "goesan_90_190",
            "duration": 90,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_60_80_max",
            "store_name": "goesan_60_80",
            "duration": 60,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_120_140_max",
            "store_name": "goesan_120_140",
            "duration": 120,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_60_20_max",
            "store_name": "goesan_60_20",
            "duration": 60,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_90_130_max",
            "store_name": "goesan_90_130",
            "duration": 90,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_120_40_max",
            "store_name": "goesan_120_40",
            "duration": 120,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_120_170_max",
            "store_name": "goesan_120_170",
            "duration": 120,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_90_90_max",
            "store_name": "goesan_90_90",
            "duration": 90,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_90_30_max",
            "store_name": "goesan_90_30",
            "duration": 90,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_60_10_max",
            "store_name": "goesan_60_10",
            "duration": 60,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_90_100_max",
            "store_name": "goesan_90_100",
            "duration": 90,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_120_70_max",
            "store_name": "goesan_120_70",
            "duration": 120,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_30_120_max",
            "store_name": "goesan_30_120",
            "duration": 30,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_30_180_max",
            "store_name": "goesan_30_180",
            "duration": 30,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_30_70_max",
            "store_name": "goesan_30_70",
            "duration": 30,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_60_150_max",
            "store_name": "goesan_60_150",
            "duration": 60,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_30_110_max",
            "store_name": "goesan_30_110",
            "duration": 30,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_120_200_max",
            "store_name": "goesan_120_200",
            "duration": 120,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_30_40_max",
            "store_name": "goesan_30_40",
            "duration": 30,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_60_160_max",
            "store_name": "goesan_60_160",
            "duration": 60,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_30_100_max",
            "store_name": "goesan_30_100",
            "duration": 30,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_60_170_max",
            "store_name": "goesan_60_170",
            "duration": 60,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_30_50_max",
            "store_name": "goesan_30_50",
            "duration": 30,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_30_130_max",
            "store_name": "goesan_30_130",
            "duration": 30,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_30_190_max",
            "store_name": "goesan_30_190",
            "duration": 30,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_60_140_max",
            "store_name": "goesan_60_140",
            "duration": 60,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_30_60_max",
            "store_name": "goesan_30_60",
            "duration": 30,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_60_200_max",
            "store_name": "goesan_60_200",
            "duration": 60,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_120_160_max",
            "store_name": "goesan_120_160",
            "duration": 120,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_90_80_max",
            "store_name": "goesan_90_80",
            "duration": 90,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_90_20_max",
            "store_name": "goesan_90_20",
            "duration": 90,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_120_60_max",
            "store_name": "goesan_120_60",
            "duration": 120,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_90_110_max",
            "store_name": "goesan_90_110",
            "duration": 90,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_90_180_max",
            "store_name": "goesan_90_180",
            "duration": 90,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_120_150_max",
            "store_name": "goesan_120_150",
            "duration": 120,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_60_90_max",
            "store_name": "goesan_60_90",
            "duration": 60,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_60_30_max",
            "store_name": "goesan_60_30",
            "duration": 60,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_90_10_max",
            "store_name": "goesan_90_10",
            "duration": 90,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_120_50_max",
            "store_name": "goesan_120_50",
            "duration": 120,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_90_120_max",
            "store_name": "goesan_90_120",
            "duration": 90,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_120_110_max",
            "store_name": "goesan_120_110",
            "duration": 120,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_120_10_max",
            "store_name": "goesan_120_10",
            "duration": 120,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_90_160_max",
            "store_name": "goesan_90_160",
            "duration": 90,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_30_200_max",
            "store_name": "goesan_30_200",
            "duration": 30,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_90_50_max",
            "store_name": "goesan_90_50",
            "duration": 90,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_60_70_max",
            "store_name": "goesan_60_70",
            "duration": 60,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_120_120_max",
            "store_name": "goesan_120_120",
            "duration": 120,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_120_80_max",
            "store_name": "goesan_120_80",
            "duration": 120,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_120_20_max",
            "store_name": "goesan_120_20",
            "duration": 120,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_90_150_max",
            "store_name": "goesan_90_150",
            "duration": 90,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_60_40_max",
            "store_name": "goesan_60_40",
            "duration": 60,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_120_180_max",
            "store_name": "goesan_120_180",
            "duration": 120,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_90_60_max",
            "store_name": "goesan_90_60",
            "duration": 90,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_30_170_max",
            "store_name": "goesan_30_170",
            "duration": 30,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_30_80_max",
            "store_name": "goesan_30_80",
            "duration": 30,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_60_100_max",
            "store_name": "goesan_60_100",
            "duration": 60,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_30_20_max",
            "store_name": "goesan_30_20",
            "duration": 30,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_30_140_max",
            "store_name": "goesan_30_140",
            "duration": 30,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_60_190_max",
            "store_name": "goesan_60_190",
            "duration": 60,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_60_130_max",
            "store_name": "goesan_60_130",
            "duration": 60,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_goesan_30_10_max",
            "store_name": "goesan_30_10",
            "duration": 30,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "괴산군",
            "admin_area_eng_name": "goesan"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_30_150_max",
            "store_name": "cheongju_heungdeok_30_150",
            "duration": 30,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_60_180_max",
            "store_name": "cheongju_heungdeok_60_180",
            "duration": 60,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_60_120_max",
            "store_name": "cheongju_heungdeok_60_120",
            "duration": 60,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_30_160_max",
            "store_name": "cheongju_heungdeok_30_160",
            "duration": 30,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_90_200_max",
            "store_name": "cheongju_heungdeok_90_200",
            "duration": 90,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_30_90_max",
            "store_name": "cheongju_heungdeok_30_90",
            "duration": 30,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_30_30_max",
            "store_name": "cheongju_heungdeok_30_30",
            "duration": 30,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_60_110_max",
            "store_name": "cheongju_heungdeok_60_110",
            "duration": 60,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_120_130_max",
            "store_name": "cheongju_heungdeok_120_130",
            "duration": 120,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_120_90_max",
            "store_name": "cheongju_heungdeok_120_90",
            "duration": 120,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_90_140_max",
            "store_name": "cheongju_heungdeok_90_140",
            "duration": 90,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_120_30_max",
            "store_name": "cheongju_heungdeok_120_30",
            "duration": 120,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_120_190_max",
            "store_name": "cheongju_heungdeok_120_190",
            "duration": 120,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_60_50_max",
            "store_name": "cheongju_heungdeok_60_50",
            "duration": 60,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_90_70_max",
            "store_name": "cheongju_heungdeok_90_70",
            "duration": 90,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_120_100_max",
            "store_name": "cheongju_heungdeok_120_100",
            "duration": 120,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_90_170_max",
            "store_name": "cheongju_heungdeok_90_170",
            "duration": 90,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_90_40_max",
            "store_name": "cheongju_heungdeok_90_40",
            "duration": 90,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_60_60_max",
            "store_name": "cheongju_heungdeok_60_60",
            "duration": 60,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_90_190_max",
            "store_name": "cheongju_heungdeok_90_190",
            "duration": 90,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_60_80_max",
            "store_name": "cheongju_heungdeok_60_80",
            "duration": 60,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_120_140_max",
            "store_name": "cheongju_heungdeok_120_140",
            "duration": 120,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_60_20_max",
            "store_name": "cheongju_heungdeok_60_20",
            "duration": 60,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_90_130_max",
            "store_name": "cheongju_heungdeok_90_130",
            "duration": 90,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_120_40_max",
            "store_name": "cheongju_heungdeok_120_40",
            "duration": 120,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_120_170_max",
            "store_name": "cheongju_heungdeok_120_170",
            "duration": 120,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_90_90_max",
            "store_name": "cheongju_heungdeok_90_90",
            "duration": 90,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_90_30_max",
            "store_name": "cheongju_heungdeok_90_30",
            "duration": 90,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_60_10_max",
            "store_name": "cheongju_heungdeok_60_10",
            "duration": 60,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_90_100_max",
            "store_name": "cheongju_heungdeok_90_100",
            "duration": 90,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_120_70_max",
            "store_name": "cheongju_heungdeok_120_70",
            "duration": 120,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_30_120_max",
            "store_name": "cheongju_heungdeok_30_120",
            "duration": 30,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_30_180_max",
            "store_name": "cheongju_heungdeok_30_180",
            "duration": 30,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_30_70_max",
            "store_name": "cheongju_heungdeok_30_70",
            "duration": 30,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_60_150_max",
            "store_name": "cheongju_heungdeok_60_150",
            "duration": 60,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_30_110_max",
            "store_name": "cheongju_heungdeok_30_110",
            "duration": 30,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_120_200_max",
            "store_name": "cheongju_heungdeok_120_200",
            "duration": 120,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_30_40_max",
            "store_name": "cheongju_heungdeok_30_40",
            "duration": 30,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_60_160_max",
            "store_name": "cheongju_heungdeok_60_160",
            "duration": 60,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_30_100_max",
            "store_name": "cheongju_heungdeok_30_100",
            "duration": 30,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_60_170_max",
            "store_name": "cheongju_heungdeok_60_170",
            "duration": 60,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_30_50_max",
            "store_name": "cheongju_heungdeok_30_50",
            "duration": 30,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_30_130_max",
            "store_name": "cheongju_heungdeok_30_130",
            "duration": 30,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_30_190_max",
            "store_name": "cheongju_heungdeok_30_190",
            "duration": 30,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_60_140_max",
            "store_name": "cheongju_heungdeok_60_140",
            "duration": 60,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_30_60_max",
            "store_name": "cheongju_heungdeok_30_60",
            "duration": 30,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_60_200_max",
            "store_name": "cheongju_heungdeok_60_200",
            "duration": 60,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_120_160_max",
            "store_name": "cheongju_heungdeok_120_160",
            "duration": 120,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_90_80_max",
            "store_name": "cheongju_heungdeok_90_80",
            "duration": 90,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_90_20_max",
            "store_name": "cheongju_heungdeok_90_20",
            "duration": 90,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_120_60_max",
            "store_name": "cheongju_heungdeok_120_60",
            "duration": 120,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_90_110_max",
            "store_name": "cheongju_heungdeok_90_110",
            "duration": 90,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_90_180_max",
            "store_name": "cheongju_heungdeok_90_180",
            "duration": 90,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_120_150_max",
            "store_name": "cheongju_heungdeok_120_150",
            "duration": 120,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_60_90_max",
            "store_name": "cheongju_heungdeok_60_90",
            "duration": 60,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_60_30_max",
            "store_name": "cheongju_heungdeok_60_30",
            "duration": 60,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_90_10_max",
            "store_name": "cheongju_heungdeok_90_10",
            "duration": 90,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_120_50_max",
            "store_name": "cheongju_heungdeok_120_50",
            "duration": 120,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_90_120_max",
            "store_name": "cheongju_heungdeok_90_120",
            "duration": 90,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_120_110_max",
            "store_name": "cheongju_heungdeok_120_110",
            "duration": 120,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_120_10_max",
            "store_name": "cheongju_heungdeok_120_10",
            "duration": 120,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_90_160_max",
            "store_name": "cheongju_heungdeok_90_160",
            "duration": 90,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_30_200_max",
            "store_name": "cheongju_heungdeok_30_200",
            "duration": 30,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_90_50_max",
            "store_name": "cheongju_heungdeok_90_50",
            "duration": 90,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_60_70_max",
            "store_name": "cheongju_heungdeok_60_70",
            "duration": 60,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_120_120_max",
            "store_name": "cheongju_heungdeok_120_120",
            "duration": 120,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_120_80_max",
            "store_name": "cheongju_heungdeok_120_80",
            "duration": 120,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_120_20_max",
            "store_name": "cheongju_heungdeok_120_20",
            "duration": 120,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_90_150_max",
            "store_name": "cheongju_heungdeok_90_150",
            "duration": 90,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_60_40_max",
            "store_name": "cheongju_heungdeok_60_40",
            "duration": 60,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_120_180_max",
            "store_name": "cheongju_heungdeok_120_180",
            "duration": 120,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_90_60_max",
            "store_name": "cheongju_heungdeok_90_60",
            "duration": 90,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_30_170_max",
            "store_name": "cheongju_heungdeok_30_170",
            "duration": 30,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_30_80_max",
            "store_name": "cheongju_heungdeok_30_80",
            "duration": 30,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_60_100_max",
            "store_name": "cheongju_heungdeok_60_100",
            "duration": 60,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_30_20_max",
            "store_name": "cheongju_heungdeok_30_20",
            "duration": 30,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_30_140_max",
            "store_name": "cheongju_heungdeok_30_140",
            "duration": 30,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_60_190_max",
            "store_name": "cheongju_heungdeok_60_190",
            "duration": 60,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_60_130_max",
            "store_name": "cheongju_heungdeok_60_130",
            "duration": 60,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_cheongju_heungdeok_30_10_max",
            "store_name": "cheongju_heungdeok_30_10",
            "duration": 30,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "청주시 흥덕구",
            "admin_area_eng_name": "cheongju_heungdeok"
        },
        {
            "layer_name": "flood_sim_yeongdong_30_150_max",
            "store_name": "yeongdong_30_150",
            "duration": 30,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_60_180_max",
            "store_name": "yeongdong_60_180",
            "duration": 60,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_60_120_max",
            "store_name": "yeongdong_60_120",
            "duration": 60,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_30_160_max",
            "store_name": "yeongdong_30_160",
            "duration": 30,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_90_200_max",
            "store_name": "yeongdong_90_200",
            "duration": 90,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_30_90_max",
            "store_name": "yeongdong_30_90",
            "duration": 30,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_30_30_max",
            "store_name": "yeongdong_30_30",
            "duration": 30,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_60_110_max",
            "store_name": "yeongdong_60_110",
            "duration": 60,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_120_130_max",
            "store_name": "yeongdong_120_130",
            "duration": 120,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_120_90_max",
            "store_name": "yeongdong_120_90",
            "duration": 120,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_90_140_max",
            "store_name": "yeongdong_90_140",
            "duration": 90,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_120_30_max",
            "store_name": "yeongdong_120_30",
            "duration": 120,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_120_190_max",
            "store_name": "yeongdong_120_190",
            "duration": 120,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_60_50_max",
            "store_name": "yeongdong_60_50",
            "duration": 60,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_90_70_max",
            "store_name": "yeongdong_90_70",
            "duration": 90,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_120_100_max",
            "store_name": "yeongdong_120_100",
            "duration": 120,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_90_170_max",
            "store_name": "yeongdong_90_170",
            "duration": 90,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_90_40_max",
            "store_name": "yeongdong_90_40",
            "duration": 90,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_60_60_max",
            "store_name": "yeongdong_60_60",
            "duration": 60,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_90_190_max",
            "store_name": "yeongdong_90_190",
            "duration": 90,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_60_80_max",
            "store_name": "yeongdong_60_80",
            "duration": 60,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_120_140_max",
            "store_name": "yeongdong_120_140",
            "duration": 120,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_60_20_max",
            "store_name": "yeongdong_60_20",
            "duration": 60,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_90_130_max",
            "store_name": "yeongdong_90_130",
            "duration": 90,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_120_40_max",
            "store_name": "yeongdong_120_40",
            "duration": 120,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_120_170_max",
            "store_name": "yeongdong_120_170",
            "duration": 120,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_90_90_max",
            "store_name": "yeongdong_90_90",
            "duration": 90,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_90_30_max",
            "store_name": "yeongdong_90_30",
            "duration": 90,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_60_10_max",
            "store_name": "yeongdong_60_10",
            "duration": 60,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_90_100_max",
            "store_name": "yeongdong_90_100",
            "duration": 90,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_120_70_max",
            "store_name": "yeongdong_120_70",
            "duration": 120,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_30_120_max",
            "store_name": "yeongdong_30_120",
            "duration": 30,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_30_180_max",
            "store_name": "yeongdong_30_180",
            "duration": 30,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_30_70_max",
            "store_name": "yeongdong_30_70",
            "duration": 30,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_60_150_max",
            "store_name": "yeongdong_60_150",
            "duration": 60,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_30_110_max",
            "store_name": "yeongdong_30_110",
            "duration": 30,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_120_200_max",
            "store_name": "yeongdong_120_200",
            "duration": 120,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_30_40_max",
            "store_name": "yeongdong_30_40",
            "duration": 30,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_60_160_max",
            "store_name": "yeongdong_60_160",
            "duration": 60,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_30_100_max",
            "store_name": "yeongdong_30_100",
            "duration": 30,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_60_170_max",
            "store_name": "yeongdong_60_170",
            "duration": 60,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_30_50_max",
            "store_name": "yeongdong_30_50",
            "duration": 30,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_30_130_max",
            "store_name": "yeongdong_30_130",
            "duration": 30,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_30_190_max",
            "store_name": "yeongdong_30_190",
            "duration": 30,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_60_140_max",
            "store_name": "yeongdong_60_140",
            "duration": 60,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_30_60_max",
            "store_name": "yeongdong_30_60",
            "duration": 30,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_60_200_max",
            "store_name": "yeongdong_60_200",
            "duration": 60,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_120_160_max",
            "store_name": "yeongdong_120_160",
            "duration": 120,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_90_80_max",
            "store_name": "yeongdong_90_80",
            "duration": 90,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_90_20_max",
            "store_name": "yeongdong_90_20",
            "duration": 90,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_120_60_max",
            "store_name": "yeongdong_120_60",
            "duration": 120,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_90_110_max",
            "store_name": "yeongdong_90_110",
            "duration": 90,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_90_180_max",
            "store_name": "yeongdong_90_180",
            "duration": 90,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_120_150_max",
            "store_name": "yeongdong_120_150",
            "duration": 120,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_60_90_max",
            "store_name": "yeongdong_60_90",
            "duration": 60,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_60_30_max",
            "store_name": "yeongdong_60_30",
            "duration": 60,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_90_10_max",
            "store_name": "yeongdong_90_10",
            "duration": 90,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_120_50_max",
            "store_name": "yeongdong_120_50",
            "duration": 120,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_90_120_max",
            "store_name": "yeongdong_90_120",
            "duration": 90,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_120_110_max",
            "store_name": "yeongdong_120_110",
            "duration": 120,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_120_10_max",
            "store_name": "yeongdong_120_10",
            "duration": 120,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_90_160_max",
            "store_name": "yeongdong_90_160",
            "duration": 90,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_30_200_max",
            "store_name": "yeongdong_30_200",
            "duration": 30,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_90_50_max",
            "store_name": "yeongdong_90_50",
            "duration": 90,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_60_70_max",
            "store_name": "yeongdong_60_70",
            "duration": 60,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_120_120_max",
            "store_name": "yeongdong_120_120",
            "duration": 120,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_120_80_max",
            "store_name": "yeongdong_120_80",
            "duration": 120,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_120_20_max",
            "store_name": "yeongdong_120_20",
            "duration": 120,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_90_150_max",
            "store_name": "yeongdong_90_150",
            "duration": 90,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_60_40_max",
            "store_name": "yeongdong_60_40",
            "duration": 60,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_120_180_max",
            "store_name": "yeongdong_120_180",
            "duration": 120,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_90_60_max",
            "store_name": "yeongdong_90_60",
            "duration": 90,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_30_170_max",
            "store_name": "yeongdong_30_170",
            "duration": 30,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_30_80_max",
            "store_name": "yeongdong_30_80",
            "duration": 30,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_60_100_max",
            "store_name": "yeongdong_60_100",
            "duration": 60,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_30_20_max",
            "store_name": "yeongdong_30_20",
            "duration": 30,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_30_140_max",
            "store_name": "yeongdong_30_140",
            "duration": 30,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_60_190_max",
            "store_name": "yeongdong_60_190",
            "duration": 60,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_60_130_max",
            "store_name": "yeongdong_60_130",
            "duration": 60,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_yeongdong_30_10_max",
            "store_name": "yeongdong_30_10",
            "duration": 30,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "영동군",
            "admin_area_eng_name": "yeongdong"
        },
        {
            "layer_name": "flood_sim_danyang_30_150_max",
            "store_name": "danyang_30_150",
            "duration": 30,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_60_180_max",
            "store_name": "danyang_60_180",
            "duration": 60,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_60_120_max",
            "store_name": "danyang_60_120",
            "duration": 60,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_30_160_max",
            "store_name": "danyang_30_160",
            "duration": 30,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_90_200_max",
            "store_name": "danyang_90_200",
            "duration": 90,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_30_90_max",
            "store_name": "danyang_30_90",
            "duration": 30,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_30_30_max",
            "store_name": "danyang_30_30",
            "duration": 30,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_60_110_max",
            "store_name": "danyang_60_110",
            "duration": 60,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_120_130_max",
            "store_name": "danyang_120_130",
            "duration": 120,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_120_90_max",
            "store_name": "danyang_120_90",
            "duration": 120,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_90_140_max",
            "store_name": "danyang_90_140",
            "duration": 90,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_120_30_max",
            "store_name": "danyang_120_30",
            "duration": 120,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_120_190_max",
            "store_name": "danyang_120_190",
            "duration": 120,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_60_50_max",
            "store_name": "danyang_60_50",
            "duration": 60,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_90_70_max",
            "store_name": "danyang_90_70",
            "duration": 90,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_120_100_max",
            "store_name": "danyang_120_100",
            "duration": 120,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_90_170_max",
            "store_name": "danyang_90_170",
            "duration": 90,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_90_40_max",
            "store_name": "danyang_90_40",
            "duration": 90,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_60_60_max",
            "store_name": "danyang_60_60",
            "duration": 60,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_90_190_max",
            "store_name": "danyang_90_190",
            "duration": 90,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_60_80_max",
            "store_name": "danyang_60_80",
            "duration": 60,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_120_140_max",
            "store_name": "danyang_120_140",
            "duration": 120,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_60_20_max",
            "store_name": "danyang_60_20",
            "duration": 60,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_90_130_max",
            "store_name": "danyang_90_130",
            "duration": 90,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_120_40_max",
            "store_name": "danyang_120_40",
            "duration": 120,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_120_170_max",
            "store_name": "danyang_120_170",
            "duration": 120,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_90_90_max",
            "store_name": "danyang_90_90",
            "duration": 90,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_90_30_max",
            "store_name": "danyang_90_30",
            "duration": 90,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_60_10_max",
            "store_name": "danyang_60_10",
            "duration": 60,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_90_100_max",
            "store_name": "danyang_90_100",
            "duration": 90,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_120_70_max",
            "store_name": "danyang_120_70",
            "duration": 120,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_30_120_max",
            "store_name": "danyang_30_120",
            "duration": 30,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_30_180_max",
            "store_name": "danyang_30_180",
            "duration": 30,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_30_70_max",
            "store_name": "danyang_30_70",
            "duration": 30,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_60_150_max",
            "store_name": "danyang_60_150",
            "duration": 60,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_30_110_max",
            "store_name": "danyang_30_110",
            "duration": 30,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_120_200_max",
            "store_name": "danyang_120_200",
            "duration": 120,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_30_40_max",
            "store_name": "danyang_30_40",
            "duration": 30,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_60_160_max",
            "store_name": "danyang_60_160",
            "duration": 60,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_30_100_max",
            "store_name": "danyang_30_100",
            "duration": 30,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_60_170_max",
            "store_name": "danyang_60_170",
            "duration": 60,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_30_50_max",
            "store_name": "danyang_30_50",
            "duration": 30,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_30_130_max",
            "store_name": "danyang_30_130",
            "duration": 30,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_30_190_max",
            "store_name": "danyang_30_190",
            "duration": 30,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_60_140_max",
            "store_name": "danyang_60_140",
            "duration": 60,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_30_60_max",
            "store_name": "danyang_30_60",
            "duration": 30,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_60_200_max",
            "store_name": "danyang_60_200",
            "duration": 60,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_120_160_max",
            "store_name": "danyang_120_160",
            "duration": 120,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_90_80_max",
            "store_name": "danyang_90_80",
            "duration": 90,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_90_20_max",
            "store_name": "danyang_90_20",
            "duration": 90,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_120_60_max",
            "store_name": "danyang_120_60",
            "duration": 120,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_90_110_max",
            "store_name": "danyang_90_110",
            "duration": 90,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_90_180_max",
            "store_name": "danyang_90_180",
            "duration": 90,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_120_150_max",
            "store_name": "danyang_120_150",
            "duration": 120,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_60_90_max",
            "store_name": "danyang_60_90",
            "duration": 60,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_60_30_max",
            "store_name": "danyang_60_30",
            "duration": 60,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_90_10_max",
            "store_name": "danyang_90_10",
            "duration": 90,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_120_50_max",
            "store_name": "danyang_120_50",
            "duration": 120,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_90_120_max",
            "store_name": "danyang_90_120",
            "duration": 90,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_120_110_max",
            "store_name": "danyang_120_110",
            "duration": 120,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_120_10_max",
            "store_name": "danyang_120_10",
            "duration": 120,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_90_160_max",
            "store_name": "danyang_90_160",
            "duration": 90,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_30_200_max",
            "store_name": "danyang_30_200",
            "duration": 30,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_90_50_max",
            "store_name": "danyang_90_50",
            "duration": 90,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_60_70_max",
            "store_name": "danyang_60_70",
            "duration": 60,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_120_120_max",
            "store_name": "danyang_120_120",
            "duration": 120,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_120_80_max",
            "store_name": "danyang_120_80",
            "duration": 120,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_120_20_max",
            "store_name": "danyang_120_20",
            "duration": 120,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_90_150_max",
            "store_name": "danyang_90_150",
            "duration": 90,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_60_40_max",
            "store_name": "danyang_60_40",
            "duration": 60,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_120_180_max",
            "store_name": "danyang_120_180",
            "duration": 120,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_90_60_max",
            "store_name": "danyang_90_60",
            "duration": 90,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_30_170_max",
            "store_name": "danyang_30_170",
            "duration": 30,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_30_80_max",
            "store_name": "danyang_30_80",
            "duration": 30,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_60_100_max",
            "store_name": "danyang_60_100",
            "duration": 60,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_30_20_max",
            "store_name": "danyang_30_20",
            "duration": 30,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_30_140_max",
            "store_name": "danyang_30_140",
            "duration": 30,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_60_190_max",
            "store_name": "danyang_60_190",
            "duration": 60,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_60_130_max",
            "store_name": "danyang_60_130",
            "duration": 60,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_danyang_30_10_max",
            "store_name": "danyang_30_10",
            "duration": 30,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "단양군",
            "admin_area_eng_name": "danyang"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_30_150_max",
            "store_name": "jeungpyeong_30_150",
            "duration": 30,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_60_180_max",
            "store_name": "jeungpyeong_60_180",
            "duration": 60,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_60_120_max",
            "store_name": "jeungpyeong_60_120",
            "duration": 60,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_30_160_max",
            "store_name": "jeungpyeong_30_160",
            "duration": 30,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_90_200_max",
            "store_name": "jeungpyeong_90_200",
            "duration": 90,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_30_90_max",
            "store_name": "jeungpyeong_30_90",
            "duration": 30,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_30_30_max",
            "store_name": "jeungpyeong_30_30",
            "duration": 30,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_60_110_max",
            "store_name": "jeungpyeong_60_110",
            "duration": 60,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_120_130_max",
            "store_name": "jeungpyeong_120_130",
            "duration": 120,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_120_90_max",
            "store_name": "jeungpyeong_120_90",
            "duration": 120,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_90_140_max",
            "store_name": "jeungpyeong_90_140",
            "duration": 90,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_120_30_max",
            "store_name": "jeungpyeong_120_30",
            "duration": 120,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_120_190_max",
            "store_name": "jeungpyeong_120_190",
            "duration": 120,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_60_50_max",
            "store_name": "jeungpyeong_60_50",
            "duration": 60,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_90_70_max",
            "store_name": "jeungpyeong_90_70",
            "duration": 90,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_120_100_max",
            "store_name": "jeungpyeong_120_100",
            "duration": 120,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_90_170_max",
            "store_name": "jeungpyeong_90_170",
            "duration": 90,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_90_40_max",
            "store_name": "jeungpyeong_90_40",
            "duration": 90,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_60_60_max",
            "store_name": "jeungpyeong_60_60",
            "duration": 60,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_90_190_max",
            "store_name": "jeungpyeong_90_190",
            "duration": 90,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_60_80_max",
            "store_name": "jeungpyeong_60_80",
            "duration": 60,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_120_140_max",
            "store_name": "jeungpyeong_120_140",
            "duration": 120,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_60_20_max",
            "store_name": "jeungpyeong_60_20",
            "duration": 60,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_90_130_max",
            "store_name": "jeungpyeong_90_130",
            "duration": 90,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_120_40_max",
            "store_name": "jeungpyeong_120_40",
            "duration": 120,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_120_170_max",
            "store_name": "jeungpyeong_120_170",
            "duration": 120,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_90_90_max",
            "store_name": "jeungpyeong_90_90",
            "duration": 90,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_90_30_max",
            "store_name": "jeungpyeong_90_30",
            "duration": 90,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_60_10_max",
            "store_name": "jeungpyeong_60_10",
            "duration": 60,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_90_100_max",
            "store_name": "jeungpyeong_90_100",
            "duration": 90,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_120_70_max",
            "store_name": "jeungpyeong_120_70",
            "duration": 120,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_30_120_max",
            "store_name": "jeungpyeong_30_120",
            "duration": 30,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_30_180_max",
            "store_name": "jeungpyeong_30_180",
            "duration": 30,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_30_70_max",
            "store_name": "jeungpyeong_30_70",
            "duration": 30,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_60_150_max",
            "store_name": "jeungpyeong_60_150",
            "duration": 60,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_30_110_max",
            "store_name": "jeungpyeong_30_110",
            "duration": 30,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_120_200_max",
            "store_name": "jeungpyeong_120_200",
            "duration": 120,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_30_40_max",
            "store_name": "jeungpyeong_30_40",
            "duration": 30,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_60_160_max",
            "store_name": "jeungpyeong_60_160",
            "duration": 60,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_30_100_max",
            "store_name": "jeungpyeong_30_100",
            "duration": 30,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_60_170_max",
            "store_name": "jeungpyeong_60_170",
            "duration": 60,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_30_50_max",
            "store_name": "jeungpyeong_30_50",
            "duration": 30,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_30_130_max",
            "store_name": "jeungpyeong_30_130",
            "duration": 30,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_30_190_max",
            "store_name": "jeungpyeong_30_190",
            "duration": 30,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_60_140_max",
            "store_name": "jeungpyeong_60_140",
            "duration": 60,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_30_60_max",
            "store_name": "jeungpyeong_30_60",
            "duration": 30,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_60_200_max",
            "store_name": "jeungpyeong_60_200",
            "duration": 60,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_120_160_max",
            "store_name": "jeungpyeong_120_160",
            "duration": 120,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_90_80_max",
            "store_name": "jeungpyeong_90_80",
            "duration": 90,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_90_20_max",
            "store_name": "jeungpyeong_90_20",
            "duration": 90,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_120_60_max",
            "store_name": "jeungpyeong_120_60",
            "duration": 120,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_90_110_max",
            "store_name": "jeungpyeong_90_110",
            "duration": 90,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_90_180_max",
            "store_name": "jeungpyeong_90_180",
            "duration": 90,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_120_150_max",
            "store_name": "jeungpyeong_120_150",
            "duration": 120,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_60_90_max",
            "store_name": "jeungpyeong_60_90",
            "duration": 60,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_60_30_max",
            "store_name": "jeungpyeong_60_30",
            "duration": 60,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_90_10_max",
            "store_name": "jeungpyeong_90_10",
            "duration": 90,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_120_50_max",
            "store_name": "jeungpyeong_120_50",
            "duration": 120,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_90_120_max",
            "store_name": "jeungpyeong_90_120",
            "duration": 90,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_120_110_max",
            "store_name": "jeungpyeong_120_110",
            "duration": 120,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_120_10_max",
            "store_name": "jeungpyeong_120_10",
            "duration": 120,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_90_160_max",
            "store_name": "jeungpyeong_90_160",
            "duration": 90,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_30_200_max",
            "store_name": "jeungpyeong_30_200",
            "duration": 30,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_90_50_max",
            "store_name": "jeungpyeong_90_50",
            "duration": 90,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_60_70_max",
            "store_name": "jeungpyeong_60_70",
            "duration": 60,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_120_120_max",
            "store_name": "jeungpyeong_120_120",
            "duration": 120,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_120_80_max",
            "store_name": "jeungpyeong_120_80",
            "duration": 120,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_120_20_max",
            "store_name": "jeungpyeong_120_20",
            "duration": 120,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_90_150_max",
            "store_name": "jeungpyeong_90_150",
            "duration": 90,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_60_40_max",
            "store_name": "jeungpyeong_60_40",
            "duration": 60,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_120_180_max",
            "store_name": "jeungpyeong_120_180",
            "duration": 120,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_90_60_max",
            "store_name": "jeungpyeong_90_60",
            "duration": 90,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_30_170_max",
            "store_name": "jeungpyeong_30_170",
            "duration": 30,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_30_80_max",
            "store_name": "jeungpyeong_30_80",
            "duration": 30,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_60_100_max",
            "store_name": "jeungpyeong_60_100",
            "duration": 60,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_30_20_max",
            "store_name": "jeungpyeong_30_20",
            "duration": 30,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_30_140_max",
            "store_name": "jeungpyeong_30_140",
            "duration": 30,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_60_190_max",
            "store_name": "jeungpyeong_60_190",
            "duration": 60,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_60_130_max",
            "store_name": "jeungpyeong_60_130",
            "duration": 60,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_jeungpyeong_30_10_max",
            "store_name": "jeungpyeong_30_10",
            "duration": 30,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "증평군",
            "admin_area_eng_name": "jeungpyeong"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_30_150_max",
            "store_name": "cheongju_sangdang_30_150",
            "duration": 30,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_60_180_max",
            "store_name": "cheongju_sangdang_60_180",
            "duration": 60,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_60_120_max",
            "store_name": "cheongju_sangdang_60_120",
            "duration": 60,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_30_160_max",
            "store_name": "cheongju_sangdang_30_160",
            "duration": 30,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_90_200_max",
            "store_name": "cheongju_sangdang_90_200",
            "duration": 90,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_30_90_max",
            "store_name": "cheongju_sangdang_30_90",
            "duration": 30,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_30_30_max",
            "store_name": "cheongju_sangdang_30_30",
            "duration": 30,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_60_110_max",
            "store_name": "cheongju_sangdang_60_110",
            "duration": 60,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_120_130_max",
            "store_name": "cheongju_sangdang_120_130",
            "duration": 120,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_120_90_max",
            "store_name": "cheongju_sangdang_120_90",
            "duration": 120,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_90_140_max",
            "store_name": "cheongju_sangdang_90_140",
            "duration": 90,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_120_30_max",
            "store_name": "cheongju_sangdang_120_30",
            "duration": 120,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_120_190_max",
            "store_name": "cheongju_sangdang_120_190",
            "duration": 120,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_60_50_max",
            "store_name": "cheongju_sangdang_60_50",
            "duration": 60,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_90_70_max",
            "store_name": "cheongju_sangdang_90_70",
            "duration": 90,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_120_100_max",
            "store_name": "cheongju_sangdang_120_100",
            "duration": 120,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_90_170_max",
            "store_name": "cheongju_sangdang_90_170",
            "duration": 90,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_90_40_max",
            "store_name": "cheongju_sangdang_90_40",
            "duration": 90,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_60_60_max",
            "store_name": "cheongju_sangdang_60_60",
            "duration": 60,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_90_190_max",
            "store_name": "cheongju_sangdang_90_190",
            "duration": 90,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_60_80_max",
            "store_name": "cheongju_sangdang_60_80",
            "duration": 60,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_120_140_max",
            "store_name": "cheongju_sangdang_120_140",
            "duration": 120,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_60_20_max",
            "store_name": "cheongju_sangdang_60_20",
            "duration": 60,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_90_130_max",
            "store_name": "cheongju_sangdang_90_130",
            "duration": 90,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_120_40_max",
            "store_name": "cheongju_sangdang_120_40",
            "duration": 120,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_120_170_max",
            "store_name": "cheongju_sangdang_120_170",
            "duration": 120,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_90_90_max",
            "store_name": "cheongju_sangdang_90_90",
            "duration": 90,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_90_30_max",
            "store_name": "cheongju_sangdang_90_30",
            "duration": 90,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_60_10_max",
            "store_name": "cheongju_sangdang_60_10",
            "duration": 60,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_90_100_max",
            "store_name": "cheongju_sangdang_90_100",
            "duration": 90,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_120_70_max",
            "store_name": "cheongju_sangdang_120_70",
            "duration": 120,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_30_120_max",
            "store_name": "cheongju_sangdang_30_120",
            "duration": 30,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_30_180_max",
            "store_name": "cheongju_sangdang_30_180",
            "duration": 30,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_30_70_max",
            "store_name": "cheongju_sangdang_30_70",
            "duration": 30,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_60_150_max",
            "store_name": "cheongju_sangdang_60_150",
            "duration": 60,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_30_110_max",
            "store_name": "cheongju_sangdang_30_110",
            "duration": 30,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_120_200_max",
            "store_name": "cheongju_sangdang_120_200",
            "duration": 120,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_30_40_max",
            "store_name": "cheongju_sangdang_30_40",
            "duration": 30,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_60_160_max",
            "store_name": "cheongju_sangdang_60_160",
            "duration": 60,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_30_100_max",
            "store_name": "cheongju_sangdang_30_100",
            "duration": 30,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_60_170_max",
            "store_name": "cheongju_sangdang_60_170",
            "duration": 60,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_30_50_max",
            "store_name": "cheongju_sangdang_30_50",
            "duration": 30,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_30_130_max",
            "store_name": "cheongju_sangdang_30_130",
            "duration": 30,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_30_190_max",
            "store_name": "cheongju_sangdang_30_190",
            "duration": 30,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_60_140_max",
            "store_name": "cheongju_sangdang_60_140",
            "duration": 60,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_30_60_max",
            "store_name": "cheongju_sangdang_30_60",
            "duration": 30,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_60_200_max",
            "store_name": "cheongju_sangdang_60_200",
            "duration": 60,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_120_160_max",
            "store_name": "cheongju_sangdang_120_160",
            "duration": 120,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_90_80_max",
            "store_name": "cheongju_sangdang_90_80",
            "duration": 90,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_90_20_max",
            "store_name": "cheongju_sangdang_90_20",
            "duration": 90,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_120_60_max",
            "store_name": "cheongju_sangdang_120_60",
            "duration": 120,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_90_110_max",
            "store_name": "cheongju_sangdang_90_110",
            "duration": 90,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_90_180_max",
            "store_name": "cheongju_sangdang_90_180",
            "duration": 90,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_120_150_max",
            "store_name": "cheongju_sangdang_120_150",
            "duration": 120,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_60_90_max",
            "store_name": "cheongju_sangdang_60_90",
            "duration": 60,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_60_30_max",
            "store_name": "cheongju_sangdang_60_30",
            "duration": 60,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_90_10_max",
            "store_name": "cheongju_sangdang_90_10",
            "duration": 90,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_120_50_max",
            "store_name": "cheongju_sangdang_120_50",
            "duration": 120,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_90_120_max",
            "store_name": "cheongju_sangdang_90_120",
            "duration": 90,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_120_110_max",
            "store_name": "cheongju_sangdang_120_110",
            "duration": 120,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_120_10_max",
            "store_name": "cheongju_sangdang_120_10",
            "duration": 120,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_90_160_max",
            "store_name": "cheongju_sangdang_90_160",
            "duration": 90,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_30_200_max",
            "store_name": "cheongju_sangdang_30_200",
            "duration": 30,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_90_50_max",
            "store_name": "cheongju_sangdang_90_50",
            "duration": 90,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_60_70_max",
            "store_name": "cheongju_sangdang_60_70",
            "duration": 60,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_120_120_max",
            "store_name": "cheongju_sangdang_120_120",
            "duration": 120,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_120_80_max",
            "store_name": "cheongju_sangdang_120_80",
            "duration": 120,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_120_20_max",
            "store_name": "cheongju_sangdang_120_20",
            "duration": 120,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_90_150_max",
            "store_name": "cheongju_sangdang_90_150",
            "duration": 90,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_60_40_max",
            "store_name": "cheongju_sangdang_60_40",
            "duration": 60,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_120_180_max",
            "store_name": "cheongju_sangdang_120_180",
            "duration": 120,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_90_60_max",
            "store_name": "cheongju_sangdang_90_60",
            "duration": 90,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_30_170_max",
            "store_name": "cheongju_sangdang_30_170",
            "duration": 30,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_30_80_max",
            "store_name": "cheongju_sangdang_30_80",
            "duration": 30,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_60_100_max",
            "store_name": "cheongju_sangdang_60_100",
            "duration": 60,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_30_20_max",
            "store_name": "cheongju_sangdang_30_20",
            "duration": 30,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_30_140_max",
            "store_name": "cheongju_sangdang_30_140",
            "duration": 30,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_60_190_max",
            "store_name": "cheongju_sangdang_60_190",
            "duration": 60,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_60_130_max",
            "store_name": "cheongju_sangdang_60_130",
            "duration": 60,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_sangdang_30_10_max",
            "store_name": "cheongju_sangdang_30_10",
            "duration": 30,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "청주시 상당구",
            "admin_area_eng_name": "cheongju_sangdang"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_30_150_max",
            "store_name": "cheongju_cheongwon_30_150",
            "duration": 30,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_60_180_max",
            "store_name": "cheongju_cheongwon_60_180",
            "duration": 60,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_60_120_max",
            "store_name": "cheongju_cheongwon_60_120",
            "duration": 60,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_30_160_max",
            "store_name": "cheongju_cheongwon_30_160",
            "duration": 30,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_90_200_max",
            "store_name": "cheongju_cheongwon_90_200",
            "duration": 90,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_30_90_max",
            "store_name": "cheongju_cheongwon_30_90",
            "duration": 30,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_30_30_max",
            "store_name": "cheongju_cheongwon_30_30",
            "duration": 30,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_60_110_max",
            "store_name": "cheongju_cheongwon_60_110",
            "duration": 60,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_120_130_max",
            "store_name": "cheongju_cheongwon_120_130",
            "duration": 120,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_120_90_max",
            "store_name": "cheongju_cheongwon_120_90",
            "duration": 120,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_90_140_max",
            "store_name": "cheongju_cheongwon_90_140",
            "duration": 90,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_120_30_max",
            "store_name": "cheongju_cheongwon_120_30",
            "duration": 120,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_120_190_max",
            "store_name": "cheongju_cheongwon_120_190",
            "duration": 120,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_60_50_max",
            "store_name": "cheongju_cheongwon_60_50",
            "duration": 60,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_90_70_max",
            "store_name": "cheongju_cheongwon_90_70",
            "duration": 90,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_120_100_max",
            "store_name": "cheongju_cheongwon_120_100",
            "duration": 120,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_90_170_max",
            "store_name": "cheongju_cheongwon_90_170",
            "duration": 90,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_90_40_max",
            "store_name": "cheongju_cheongwon_90_40",
            "duration": 90,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_60_60_max",
            "store_name": "cheongju_cheongwon_60_60",
            "duration": 60,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_90_190_max",
            "store_name": "cheongju_cheongwon_90_190",
            "duration": 90,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_60_80_max",
            "store_name": "cheongju_cheongwon_60_80",
            "duration": 60,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_120_140_max",
            "store_name": "cheongju_cheongwon_120_140",
            "duration": 120,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_60_20_max",
            "store_name": "cheongju_cheongwon_60_20",
            "duration": 60,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_90_130_max",
            "store_name": "cheongju_cheongwon_90_130",
            "duration": 90,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_120_40_max",
            "store_name": "cheongju_cheongwon_120_40",
            "duration": 120,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_120_170_max",
            "store_name": "cheongju_cheongwon_120_170",
            "duration": 120,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_90_90_max",
            "store_name": "cheongju_cheongwon_90_90",
            "duration": 90,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_90_30_max",
            "store_name": "cheongju_cheongwon_90_30",
            "duration": 90,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_60_10_max",
            "store_name": "cheongju_cheongwon_60_10",
            "duration": 60,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_90_100_max",
            "store_name": "cheongju_cheongwon_90_100",
            "duration": 90,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_120_70_max",
            "store_name": "cheongju_cheongwon_120_70",
            "duration": 120,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_30_120_max",
            "store_name": "cheongju_cheongwon_30_120",
            "duration": 30,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_30_180_max",
            "store_name": "cheongju_cheongwon_30_180",
            "duration": 30,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_30_70_max",
            "store_name": "cheongju_cheongwon_30_70",
            "duration": 30,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_60_150_max",
            "store_name": "cheongju_cheongwon_60_150",
            "duration": 60,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_30_110_max",
            "store_name": "cheongju_cheongwon_30_110",
            "duration": 30,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_120_200_max",
            "store_name": "cheongju_cheongwon_120_200",
            "duration": 120,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_30_40_max",
            "store_name": "cheongju_cheongwon_30_40",
            "duration": 30,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_60_160_max",
            "store_name": "cheongju_cheongwon_60_160",
            "duration": 60,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_30_100_max",
            "store_name": "cheongju_cheongwon_30_100",
            "duration": 30,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_60_170_max",
            "store_name": "cheongju_cheongwon_60_170",
            "duration": 60,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_30_50_max",
            "store_name": "cheongju_cheongwon_30_50",
            "duration": 30,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_30_130_max",
            "store_name": "cheongju_cheongwon_30_130",
            "duration": 30,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_30_190_max",
            "store_name": "cheongju_cheongwon_30_190",
            "duration": 30,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_60_140_max",
            "store_name": "cheongju_cheongwon_60_140",
            "duration": 60,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_30_60_max",
            "store_name": "cheongju_cheongwon_30_60",
            "duration": 30,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_60_200_max",
            "store_name": "cheongju_cheongwon_60_200",
            "duration": 60,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_120_160_max",
            "store_name": "cheongju_cheongwon_120_160",
            "duration": 120,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_90_80_max",
            "store_name": "cheongju_cheongwon_90_80",
            "duration": 90,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_90_20_max",
            "store_name": "cheongju_cheongwon_90_20",
            "duration": 90,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_120_60_max",
            "store_name": "cheongju_cheongwon_120_60",
            "duration": 120,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_90_110_max",
            "store_name": "cheongju_cheongwon_90_110",
            "duration": 90,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_90_180_max",
            "store_name": "cheongju_cheongwon_90_180",
            "duration": 90,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_120_150_max",
            "store_name": "cheongju_cheongwon_120_150",
            "duration": 120,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_60_90_max",
            "store_name": "cheongju_cheongwon_60_90",
            "duration": 60,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_60_30_max",
            "store_name": "cheongju_cheongwon_60_30",
            "duration": 60,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_90_10_max",
            "store_name": "cheongju_cheongwon_90_10",
            "duration": 90,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_120_50_max",
            "store_name": "cheongju_cheongwon_120_50",
            "duration": 120,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_90_120_max",
            "store_name": "cheongju_cheongwon_90_120",
            "duration": 90,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_120_110_max",
            "store_name": "cheongju_cheongwon_120_110",
            "duration": 120,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_120_10_max",
            "store_name": "cheongju_cheongwon_120_10",
            "duration": 120,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_90_160_max",
            "store_name": "cheongju_cheongwon_90_160",
            "duration": 90,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_30_200_max",
            "store_name": "cheongju_cheongwon_30_200",
            "duration": 30,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_90_50_max",
            "store_name": "cheongju_cheongwon_90_50",
            "duration": 90,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_60_70_max",
            "store_name": "cheongju_cheongwon_60_70",
            "duration": 60,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_120_120_max",
            "store_name": "cheongju_cheongwon_120_120",
            "duration": 120,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_120_80_max",
            "store_name": "cheongju_cheongwon_120_80",
            "duration": 120,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_120_20_max",
            "store_name": "cheongju_cheongwon_120_20",
            "duration": 120,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_90_150_max",
            "store_name": "cheongju_cheongwon_90_150",
            "duration": 90,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_60_40_max",
            "store_name": "cheongju_cheongwon_60_40",
            "duration": 60,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_120_180_max",
            "store_name": "cheongju_cheongwon_120_180",
            "duration": 120,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_90_60_max",
            "store_name": "cheongju_cheongwon_90_60",
            "duration": 90,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_30_170_max",
            "store_name": "cheongju_cheongwon_30_170",
            "duration": 30,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_30_80_max",
            "store_name": "cheongju_cheongwon_30_80",
            "duration": 30,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_60_100_max",
            "store_name": "cheongju_cheongwon_60_100",
            "duration": 60,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_30_20_max",
            "store_name": "cheongju_cheongwon_30_20",
            "duration": 30,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_30_140_max",
            "store_name": "cheongju_cheongwon_30_140",
            "duration": 30,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_60_190_max",
            "store_name": "cheongju_cheongwon_60_190",
            "duration": 60,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_60_130_max",
            "store_name": "cheongju_cheongwon_60_130",
            "duration": 60,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_cheongju_cheongwon_30_10_max",
            "store_name": "cheongju_cheongwon_30_10",
            "duration": 30,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "청주시 청원구",
            "admin_area_eng_name": "cheongju_cheongwon"
        },
        {
            "layer_name": "flood_sim_jecheon_30_150_max",
            "store_name": "jecheon_30_150",
            "duration": 30,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_60_180_max",
            "store_name": "jecheon_60_180",
            "duration": 60,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_60_120_max",
            "store_name": "jecheon_60_120",
            "duration": 60,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_30_160_max",
            "store_name": "jecheon_30_160",
            "duration": 30,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_90_200_max",
            "store_name": "jecheon_90_200",
            "duration": 90,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_30_90_max",
            "store_name": "jecheon_30_90",
            "duration": 30,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_30_30_max",
            "store_name": "jecheon_30_30",
            "duration": 30,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_60_110_max",
            "store_name": "jecheon_60_110",
            "duration": 60,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_120_130_max",
            "store_name": "jecheon_120_130",
            "duration": 120,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_120_90_max",
            "store_name": "jecheon_120_90",
            "duration": 120,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_90_140_max",
            "store_name": "jecheon_90_140",
            "duration": 90,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_120_30_max",
            "store_name": "jecheon_120_30",
            "duration": 120,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_120_190_max",
            "store_name": "jecheon_120_190",
            "duration": 120,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_60_50_max",
            "store_name": "jecheon_60_50",
            "duration": 60,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_90_70_max",
            "store_name": "jecheon_90_70",
            "duration": 90,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_120_100_max",
            "store_name": "jecheon_120_100",
            "duration": 120,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_90_170_max",
            "store_name": "jecheon_90_170",
            "duration": 90,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_90_40_max",
            "store_name": "jecheon_90_40",
            "duration": 90,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_60_60_max",
            "store_name": "jecheon_60_60",
            "duration": 60,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_90_190_max",
            "store_name": "jecheon_90_190",
            "duration": 90,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_60_80_max",
            "store_name": "jecheon_60_80",
            "duration": 60,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_120_140_max",
            "store_name": "jecheon_120_140",
            "duration": 120,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_60_20_max",
            "store_name": "jecheon_60_20",
            "duration": 60,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_90_130_max",
            "store_name": "jecheon_90_130",
            "duration": 90,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_120_40_max",
            "store_name": "jecheon_120_40",
            "duration": 120,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_120_170_max",
            "store_name": "jecheon_120_170",
            "duration": 120,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_90_90_max",
            "store_name": "jecheon_90_90",
            "duration": 90,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_90_30_max",
            "store_name": "jecheon_90_30",
            "duration": 90,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_60_10_max",
            "store_name": "jecheon_60_10",
            "duration": 60,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_90_100_max",
            "store_name": "jecheon_90_100",
            "duration": 90,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_120_70_max",
            "store_name": "jecheon_120_70",
            "duration": 120,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_30_120_max",
            "store_name": "jecheon_30_120",
            "duration": 30,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_30_180_max",
            "store_name": "jecheon_30_180",
            "duration": 30,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_30_70_max",
            "store_name": "jecheon_30_70",
            "duration": 30,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_60_150_max",
            "store_name": "jecheon_60_150",
            "duration": 60,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_30_110_max",
            "store_name": "jecheon_30_110",
            "duration": 30,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_120_200_max",
            "store_name": "jecheon_120_200",
            "duration": 120,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_30_40_max",
            "store_name": "jecheon_30_40",
            "duration": 30,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_60_160_max",
            "store_name": "jecheon_60_160",
            "duration": 60,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_30_100_max",
            "store_name": "jecheon_30_100",
            "duration": 30,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_60_170_max",
            "store_name": "jecheon_60_170",
            "duration": 60,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_30_50_max",
            "store_name": "jecheon_30_50",
            "duration": 30,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_30_130_max",
            "store_name": "jecheon_30_130",
            "duration": 30,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_30_190_max",
            "store_name": "jecheon_30_190",
            "duration": 30,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_60_140_max",
            "store_name": "jecheon_60_140",
            "duration": 60,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_30_60_max",
            "store_name": "jecheon_30_60",
            "duration": 30,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_60_200_max",
            "store_name": "jecheon_60_200",
            "duration": 60,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_120_160_max",
            "store_name": "jecheon_120_160",
            "duration": 120,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_90_80_max",
            "store_name": "jecheon_90_80",
            "duration": 90,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_90_20_max",
            "store_name": "jecheon_90_20",
            "duration": 90,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_120_60_max",
            "store_name": "jecheon_120_60",
            "duration": 120,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_90_110_max",
            "store_name": "jecheon_90_110",
            "duration": 90,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_90_180_max",
            "store_name": "jecheon_90_180",
            "duration": 90,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_120_150_max",
            "store_name": "jecheon_120_150",
            "duration": 120,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_60_90_max",
            "store_name": "jecheon_60_90",
            "duration": 60,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_60_30_max",
            "store_name": "jecheon_60_30",
            "duration": 60,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_90_10_max",
            "store_name": "jecheon_90_10",
            "duration": 90,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_120_50_max",
            "store_name": "jecheon_120_50",
            "duration": 120,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_90_120_max",
            "store_name": "jecheon_90_120",
            "duration": 90,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_120_110_max",
            "store_name": "jecheon_120_110",
            "duration": 120,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_120_10_max",
            "store_name": "jecheon_120_10",
            "duration": 120,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_90_160_max",
            "store_name": "jecheon_90_160",
            "duration": 90,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_30_200_max",
            "store_name": "jecheon_30_200",
            "duration": 30,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_90_50_max",
            "store_name": "jecheon_90_50",
            "duration": 90,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_60_70_max",
            "store_name": "jecheon_60_70",
            "duration": 60,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_120_120_max",
            "store_name": "jecheon_120_120",
            "duration": 120,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_120_80_max",
            "store_name": "jecheon_120_80",
            "duration": 120,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_120_20_max",
            "store_name": "jecheon_120_20",
            "duration": 120,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_90_150_max",
            "store_name": "jecheon_90_150",
            "duration": 90,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_60_40_max",
            "store_name": "jecheon_60_40",
            "duration": 60,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_120_180_max",
            "store_name": "jecheon_120_180",
            "duration": 120,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_90_60_max",
            "store_name": "jecheon_90_60",
            "duration": 90,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_30_170_max",
            "store_name": "jecheon_30_170",
            "duration": 30,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_30_80_max",
            "store_name": "jecheon_30_80",
            "duration": 30,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_60_100_max",
            "store_name": "jecheon_60_100",
            "duration": 60,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_30_20_max",
            "store_name": "jecheon_30_20",
            "duration": 30,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_30_140_max",
            "store_name": "jecheon_30_140",
            "duration": 30,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_60_190_max",
            "store_name": "jecheon_60_190",
            "duration": 60,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_60_130_max",
            "store_name": "jecheon_60_130",
            "duration": 60,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_jecheon_30_10_max",
            "store_name": "jecheon_30_10",
            "duration": 30,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "제천시",
            "admin_area_eng_name": "jecheon"
        },
        {
            "layer_name": "flood_sim_chungju_30_150_max",
            "store_name": "chungju_30_150",
            "duration": 30,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_60_180_max",
            "store_name": "chungju_60_180",
            "duration": 60,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_60_120_max",
            "store_name": "chungju_60_120",
            "duration": 60,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_30_160_max",
            "store_name": "chungju_30_160",
            "duration": 30,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_90_200_max",
            "store_name": "chungju_90_200",
            "duration": 90,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_30_90_max",
            "store_name": "chungju_30_90",
            "duration": 30,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_30_30_max",
            "store_name": "chungju_30_30",
            "duration": 30,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_60_110_max",
            "store_name": "chungju_60_110",
            "duration": 60,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_120_130_max",
            "store_name": "chungju_120_130",
            "duration": 120,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_120_90_max",
            "store_name": "chungju_120_90",
            "duration": 120,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_90_140_max",
            "store_name": "chungju_90_140",
            "duration": 90,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_120_30_max",
            "store_name": "chungju_120_30",
            "duration": 120,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_120_190_max",
            "store_name": "chungju_120_190",
            "duration": 120,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_60_50_max",
            "store_name": "chungju_60_50",
            "duration": 60,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_90_70_max",
            "store_name": "chungju_90_70",
            "duration": 90,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_120_100_max",
            "store_name": "chungju_120_100",
            "duration": 120,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_90_170_max",
            "store_name": "chungju_90_170",
            "duration": 90,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_90_40_max",
            "store_name": "chungju_90_40",
            "duration": 90,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_60_60_max",
            "store_name": "chungju_60_60",
            "duration": 60,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_90_190_max",
            "store_name": "chungju_90_190",
            "duration": 90,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_60_80_max",
            "store_name": "chungju_60_80",
            "duration": 60,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_120_140_max",
            "store_name": "chungju_120_140",
            "duration": 120,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_60_20_max",
            "store_name": "chungju_60_20",
            "duration": 60,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_90_130_max",
            "store_name": "chungju_90_130",
            "duration": 90,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_120_40_max",
            "store_name": "chungju_120_40",
            "duration": 120,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_120_170_max",
            "store_name": "chungju_120_170",
            "duration": 120,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_90_90_max",
            "store_name": "chungju_90_90",
            "duration": 90,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_90_30_max",
            "store_name": "chungju_90_30",
            "duration": 90,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_60_10_max",
            "store_name": "chungju_60_10",
            "duration": 60,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_90_100_max",
            "store_name": "chungju_90_100",
            "duration": 90,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_120_70_max",
            "store_name": "chungju_120_70",
            "duration": 120,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_30_120_max",
            "store_name": "chungju_30_120",
            "duration": 30,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_30_180_max",
            "store_name": "chungju_30_180",
            "duration": 30,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_30_70_max",
            "store_name": "chungju_30_70",
            "duration": 30,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_60_150_max",
            "store_name": "chungju_60_150",
            "duration": 60,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_30_110_max",
            "store_name": "chungju_30_110",
            "duration": 30,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_120_200_max",
            "store_name": "chungju_120_200",
            "duration": 120,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_30_40_max",
            "store_name": "chungju_30_40",
            "duration": 30,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_60_160_max",
            "store_name": "chungju_60_160",
            "duration": 60,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_30_100_max",
            "store_name": "chungju_30_100",
            "duration": 30,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_60_170_max",
            "store_name": "chungju_60_170",
            "duration": 60,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_30_50_max",
            "store_name": "chungju_30_50",
            "duration": 30,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_30_130_max",
            "store_name": "chungju_30_130",
            "duration": 30,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_30_190_max",
            "store_name": "chungju_30_190",
            "duration": 30,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_60_140_max",
            "store_name": "chungju_60_140",
            "duration": 60,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_30_60_max",
            "store_name": "chungju_30_60",
            "duration": 30,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_60_200_max",
            "store_name": "chungju_60_200",
            "duration": 60,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_120_160_max",
            "store_name": "chungju_120_160",
            "duration": 120,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_90_80_max",
            "store_name": "chungju_90_80",
            "duration": 90,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_90_20_max",
            "store_name": "chungju_90_20",
            "duration": 90,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_120_60_max",
            "store_name": "chungju_120_60",
            "duration": 120,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_90_110_max",
            "store_name": "chungju_90_110",
            "duration": 90,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_90_180_max",
            "store_name": "chungju_90_180",
            "duration": 90,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_120_150_max",
            "store_name": "chungju_120_150",
            "duration": 120,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_60_90_max",
            "store_name": "chungju_60_90",
            "duration": 60,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_60_30_max",
            "store_name": "chungju_60_30",
            "duration": 60,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_90_10_max",
            "store_name": "chungju_90_10",
            "duration": 90,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_120_50_max",
            "store_name": "chungju_120_50",
            "duration": 120,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_90_120_max",
            "store_name": "chungju_90_120",
            "duration": 90,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_120_110_max",
            "store_name": "chungju_120_110",
            "duration": 120,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_120_10_max",
            "store_name": "chungju_120_10",
            "duration": 120,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_90_160_max",
            "store_name": "chungju_90_160",
            "duration": 90,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_30_200_max",
            "store_name": "chungju_30_200",
            "duration": 30,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_90_50_max",
            "store_name": "chungju_90_50",
            "duration": 90,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_60_70_max",
            "store_name": "chungju_60_70",
            "duration": 60,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_120_120_max",
            "store_name": "chungju_120_120",
            "duration": 120,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_120_80_max",
            "store_name": "chungju_120_80",
            "duration": 120,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_120_20_max",
            "store_name": "chungju_120_20",
            "duration": 120,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_90_150_max",
            "store_name": "chungju_90_150",
            "duration": 90,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_60_40_max",
            "store_name": "chungju_60_40",
            "duration": 60,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_120_180_max",
            "store_name": "chungju_120_180",
            "duration": 120,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_90_60_max",
            "store_name": "chungju_90_60",
            "duration": 90,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_30_170_max",
            "store_name": "chungju_30_170",
            "duration": 30,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_30_80_max",
            "store_name": "chungju_30_80",
            "duration": 30,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_60_100_max",
            "store_name": "chungju_60_100",
            "duration": 60,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_30_20_max",
            "store_name": "chungju_30_20",
            "duration": 30,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_30_140_max",
            "store_name": "chungju_30_140",
            "duration": 30,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_60_190_max",
            "store_name": "chungju_60_190",
            "duration": 60,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_60_130_max",
            "store_name": "chungju_60_130",
            "duration": 60,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_chungju_30_10_max",
            "store_name": "chungju_30_10",
            "duration": 30,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "충주시",
            "admin_area_eng_name": "chungju"
        },
        {
            "layer_name": "flood_sim_eumseong_30_150_max",
            "store_name": "eumseong_30_150",
            "duration": 30,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_60_180_max",
            "store_name": "eumseong_60_180",
            "duration": 60,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_60_120_max",
            "store_name": "eumseong_60_120",
            "duration": 60,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_30_160_max",
            "store_name": "eumseong_30_160",
            "duration": 30,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_90_200_max",
            "store_name": "eumseong_90_200",
            "duration": 90,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_30_90_max",
            "store_name": "eumseong_30_90",
            "duration": 30,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_30_30_max",
            "store_name": "eumseong_30_30",
            "duration": 30,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_60_110_max",
            "store_name": "eumseong_60_110",
            "duration": 60,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_120_130_max",
            "store_name": "eumseong_120_130",
            "duration": 120,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_120_90_max",
            "store_name": "eumseong_120_90",
            "duration": 120,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_90_140_max",
            "store_name": "eumseong_90_140",
            "duration": 90,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_120_30_max",
            "store_name": "eumseong_120_30",
            "duration": 120,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_120_190_max",
            "store_name": "eumseong_120_190",
            "duration": 120,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_60_50_max",
            "store_name": "eumseong_60_50",
            "duration": 60,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_90_70_max",
            "store_name": "eumseong_90_70",
            "duration": 90,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_120_100_max",
            "store_name": "eumseong_120_100",
            "duration": 120,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_90_170_max",
            "store_name": "eumseong_90_170",
            "duration": 90,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_90_40_max",
            "store_name": "eumseong_90_40",
            "duration": 90,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_60_60_max",
            "store_name": "eumseong_60_60",
            "duration": 60,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_90_190_max",
            "store_name": "eumseong_90_190",
            "duration": 90,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_60_80_max",
            "store_name": "eumseong_60_80",
            "duration": 60,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_120_140_max",
            "store_name": "eumseong_120_140",
            "duration": 120,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_60_20_max",
            "store_name": "eumseong_60_20",
            "duration": 60,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_90_130_max",
            "store_name": "eumseong_90_130",
            "duration": 90,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_120_40_max",
            "store_name": "eumseong_120_40",
            "duration": 120,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_120_170_max",
            "store_name": "eumseong_120_170",
            "duration": 120,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_90_90_max",
            "store_name": "eumseong_90_90",
            "duration": 90,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_90_30_max",
            "store_name": "eumseong_90_30",
            "duration": 90,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_60_10_max",
            "store_name": "eumseong_60_10",
            "duration": 60,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_90_100_max",
            "store_name": "eumseong_90_100",
            "duration": 90,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_120_70_max",
            "store_name": "eumseong_120_70",
            "duration": 120,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_30_120_max",
            "store_name": "eumseong_30_120",
            "duration": 30,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_30_180_max",
            "store_name": "eumseong_30_180",
            "duration": 30,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_30_70_max",
            "store_name": "eumseong_30_70",
            "duration": 30,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_60_150_max",
            "store_name": "eumseong_60_150",
            "duration": 60,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_30_110_max",
            "store_name": "eumseong_30_110",
            "duration": 30,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_120_200_max",
            "store_name": "eumseong_120_200",
            "duration": 120,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_30_40_max",
            "store_name": "eumseong_30_40",
            "duration": 30,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_60_160_max",
            "store_name": "eumseong_60_160",
            "duration": 60,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_30_100_max",
            "store_name": "eumseong_30_100",
            "duration": 30,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_60_170_max",
            "store_name": "eumseong_60_170",
            "duration": 60,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_30_50_max",
            "store_name": "eumseong_30_50",
            "duration": 30,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_30_130_max",
            "store_name": "eumseong_30_130",
            "duration": 30,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_30_190_max",
            "store_name": "eumseong_30_190",
            "duration": 30,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_60_140_max",
            "store_name": "eumseong_60_140",
            "duration": 60,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_30_60_max",
            "store_name": "eumseong_30_60",
            "duration": 30,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_60_200_max",
            "store_name": "eumseong_60_200",
            "duration": 60,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_120_160_max",
            "store_name": "eumseong_120_160",
            "duration": 120,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_90_80_max",
            "store_name": "eumseong_90_80",
            "duration": 90,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_90_20_max",
            "store_name": "eumseong_90_20",
            "duration": 90,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_120_60_max",
            "store_name": "eumseong_120_60",
            "duration": 120,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_90_110_max",
            "store_name": "eumseong_90_110",
            "duration": 90,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_90_180_max",
            "store_name": "eumseong_90_180",
            "duration": 90,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_120_150_max",
            "store_name": "eumseong_120_150",
            "duration": 120,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_60_90_max",
            "store_name": "eumseong_60_90",
            "duration": 60,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_60_30_max",
            "store_name": "eumseong_60_30",
            "duration": 60,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_90_10_max",
            "store_name": "eumseong_90_10",
            "duration": 90,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_120_50_max",
            "store_name": "eumseong_120_50",
            "duration": 120,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_90_120_max",
            "store_name": "eumseong_90_120",
            "duration": 90,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_120_110_max",
            "store_name": "eumseong_120_110",
            "duration": 120,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_120_10_max",
            "store_name": "eumseong_120_10",
            "duration": 120,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_90_160_max",
            "store_name": "eumseong_90_160",
            "duration": 90,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_30_200_max",
            "store_name": "eumseong_30_200",
            "duration": 30,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_90_50_max",
            "store_name": "eumseong_90_50",
            "duration": 90,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_60_70_max",
            "store_name": "eumseong_60_70",
            "duration": 60,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_120_120_max",
            "store_name": "eumseong_120_120",
            "duration": 120,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_120_80_max",
            "store_name": "eumseong_120_80",
            "duration": 120,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_120_20_max",
            "store_name": "eumseong_120_20",
            "duration": 120,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_90_150_max",
            "store_name": "eumseong_90_150",
            "duration": 90,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_60_40_max",
            "store_name": "eumseong_60_40",
            "duration": 60,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_120_180_max",
            "store_name": "eumseong_120_180",
            "duration": 120,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_90_60_max",
            "store_name": "eumseong_90_60",
            "duration": 90,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_30_170_max",
            "store_name": "eumseong_30_170",
            "duration": 30,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_30_80_max",
            "store_name": "eumseong_30_80",
            "duration": 30,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_60_100_max",
            "store_name": "eumseong_60_100",
            "duration": 60,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_30_20_max",
            "store_name": "eumseong_30_20",
            "duration": 30,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_30_140_max",
            "store_name": "eumseong_30_140",
            "duration": 30,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_60_190_max",
            "store_name": "eumseong_60_190",
            "duration": 60,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_60_130_max",
            "store_name": "eumseong_60_130",
            "duration": 60,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_eumseong_30_10_max",
            "store_name": "eumseong_30_10",
            "duration": 30,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "음성군",
            "admin_area_eng_name": "eumseong"
        },
        {
            "layer_name": "flood_sim_boeun_30_150_max",
            "store_name": "boeun_30_150",
            "duration": 30,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_60_180_max",
            "store_name": "boeun_60_180",
            "duration": 60,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_60_120_max",
            "store_name": "boeun_60_120",
            "duration": 60,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_30_160_max",
            "store_name": "boeun_30_160",
            "duration": 30,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_90_200_max",
            "store_name": "boeun_90_200",
            "duration": 90,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_30_90_max",
            "store_name": "boeun_30_90",
            "duration": 30,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_30_30_max",
            "store_name": "boeun_30_30",
            "duration": 30,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_60_110_max",
            "store_name": "boeun_60_110",
            "duration": 60,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_120_130_max",
            "store_name": "boeun_120_130",
            "duration": 120,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_120_90_max",
            "store_name": "boeun_120_90",
            "duration": 120,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_90_140_max",
            "store_name": "boeun_90_140",
            "duration": 90,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_120_30_max",
            "store_name": "boeun_120_30",
            "duration": 120,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_120_190_max",
            "store_name": "boeun_120_190",
            "duration": 120,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_60_50_max",
            "store_name": "boeun_60_50",
            "duration": 60,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_90_70_max",
            "store_name": "boeun_90_70",
            "duration": 90,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_120_100_max",
            "store_name": "boeun_120_100",
            "duration": 120,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_90_170_max",
            "store_name": "boeun_90_170",
            "duration": 90,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_90_40_max",
            "store_name": "boeun_90_40",
            "duration": 90,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_60_60_max",
            "store_name": "boeun_60_60",
            "duration": 60,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_90_190_max",
            "store_name": "boeun_90_190",
            "duration": 90,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_60_80_max",
            "store_name": "boeun_60_80",
            "duration": 60,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_120_140_max",
            "store_name": "boeun_120_140",
            "duration": 120,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_60_20_max",
            "store_name": "boeun_60_20",
            "duration": 60,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_90_130_max",
            "store_name": "boeun_90_130",
            "duration": 90,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_120_40_max",
            "store_name": "boeun_120_40",
            "duration": 120,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_120_170_max",
            "store_name": "boeun_120_170",
            "duration": 120,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_90_90_max",
            "store_name": "boeun_90_90",
            "duration": 90,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_90_30_max",
            "store_name": "boeun_90_30",
            "duration": 90,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_60_10_max",
            "store_name": "boeun_60_10",
            "duration": 60,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_90_100_max",
            "store_name": "boeun_90_100",
            "duration": 90,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_120_70_max",
            "store_name": "boeun_120_70",
            "duration": 120,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_30_120_max",
            "store_name": "boeun_30_120",
            "duration": 30,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_30_180_max",
            "store_name": "boeun_30_180",
            "duration": 30,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_30_70_max",
            "store_name": "boeun_30_70",
            "duration": 30,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_60_150_max",
            "store_name": "boeun_60_150",
            "duration": 60,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_30_110_max",
            "store_name": "boeun_30_110",
            "duration": 30,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_120_200_max",
            "store_name": "boeun_120_200",
            "duration": 120,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_30_40_max",
            "store_name": "boeun_30_40",
            "duration": 30,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_60_160_max",
            "store_name": "boeun_60_160",
            "duration": 60,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_30_100_max",
            "store_name": "boeun_30_100",
            "duration": 30,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_60_170_max",
            "store_name": "boeun_60_170",
            "duration": 60,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_30_50_max",
            "store_name": "boeun_30_50",
            "duration": 30,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_30_130_max",
            "store_name": "boeun_30_130",
            "duration": 30,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_30_190_max",
            "store_name": "boeun_30_190",
            "duration": 30,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_60_140_max",
            "store_name": "boeun_60_140",
            "duration": 60,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_30_60_max",
            "store_name": "boeun_30_60",
            "duration": 30,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_60_200_max",
            "store_name": "boeun_60_200",
            "duration": 60,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_120_160_max",
            "store_name": "boeun_120_160",
            "duration": 120,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_90_80_max",
            "store_name": "boeun_90_80",
            "duration": 90,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_90_20_max",
            "store_name": "boeun_90_20",
            "duration": 90,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_120_60_max",
            "store_name": "boeun_120_60",
            "duration": 120,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_90_110_max",
            "store_name": "boeun_90_110",
            "duration": 90,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_90_180_max",
            "store_name": "boeun_90_180",
            "duration": 90,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_120_150_max",
            "store_name": "boeun_120_150",
            "duration": 120,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_60_90_max",
            "store_name": "boeun_60_90",
            "duration": 60,
            "rainfall": 90,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_60_30_max",
            "store_name": "boeun_60_30",
            "duration": 60,
            "rainfall": 30,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_90_10_max",
            "store_name": "boeun_90_10",
            "duration": 90,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_120_50_max",
            "store_name": "boeun_120_50",
            "duration": 120,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_90_120_max",
            "store_name": "boeun_90_120",
            "duration": 90,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_120_110_max",
            "store_name": "boeun_120_110",
            "duration": 120,
            "rainfall": 110,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_120_10_max",
            "store_name": "boeun_120_10",
            "duration": 120,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_90_160_max",
            "store_name": "boeun_90_160",
            "duration": 90,
            "rainfall": 160,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_30_200_max",
            "store_name": "boeun_30_200",
            "duration": 30,
            "rainfall": 200,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_90_50_max",
            "store_name": "boeun_90_50",
            "duration": 90,
            "rainfall": 50,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_60_70_max",
            "store_name": "boeun_60_70",
            "duration": 60,
            "rainfall": 70,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_120_120_max",
            "store_name": "boeun_120_120",
            "duration": 120,
            "rainfall": 120,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_120_80_max",
            "store_name": "boeun_120_80",
            "duration": 120,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_120_20_max",
            "store_name": "boeun_120_20",
            "duration": 120,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_90_150_max",
            "store_name": "boeun_90_150",
            "duration": 90,
            "rainfall": 150,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_60_40_max",
            "store_name": "boeun_60_40",
            "duration": 60,
            "rainfall": 40,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_120_180_max",
            "store_name": "boeun_120_180",
            "duration": 120,
            "rainfall": 180,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_90_60_max",
            "store_name": "boeun_90_60",
            "duration": 90,
            "rainfall": 60,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_30_170_max",
            "store_name": "boeun_30_170",
            "duration": 30,
            "rainfall": 170,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_30_80_max",
            "store_name": "boeun_30_80",
            "duration": 30,
            "rainfall": 80,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_60_100_max",
            "store_name": "boeun_60_100",
            "duration": 60,
            "rainfall": 100,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_30_20_max",
            "store_name": "boeun_30_20",
            "duration": 30,
            "rainfall": 20,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_30_140_max",
            "store_name": "boeun_30_140",
            "duration": 30,
            "rainfall": 140,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_60_190_max",
            "store_name": "boeun_60_190",
            "duration": 60,
            "rainfall": 190,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_60_130_max",
            "store_name": "boeun_60_130",
            "duration": 60,
            "rainfall": 130,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        },
        {
            "layer_name": "flood_sim_boeun_30_10_max",
            "store_name": "boeun_30_10",
            "duration": 30,
            "rainfall": 10,
            "time_step": "max",
            "admin_area_name": "보은군",
            "admin_area_eng_name": "boeun"
        }
    ];

    ngOnInit() {
        this.globalEvtSvc.DeptNameEvt.subscribe((evt) => {
            this.isPopupVisible = (evt == 'waterDept');
        })
        this.globalEvtSvc.menuEvt.subscribe((evt) => {
            if (evt == 'Rainfall' && this.isPopupVisible) {
                this.isPopupVisible = false;
            }
            else if (evt == 'Rainfall') {
                this.isPopupVisible = true;
            }
        })
    }

    ngOnDestroy() {
    }

    private removeWmsLayer() {
        if (this.wmsLayers.length > 0) {
            this.viewer.imageryLayers.remove(this.wmsLayers[0].layer);
            this.wmsLayers = [];
        }
    }
  onLocationChange() {
    // 기존 WMS 레이어 제거
    this.removeWmsLayer();
    this.rainfallService.rainFallFcstEvt.emit(this.selectedLocation)
    this.activeLayer = null;

    // 기존 모든 DataSource 제거 (POI 포함)
    this.viewer.dataSources.removeAll();
    this.currentDataSource = null;

    if (!this.selectedLocation) return;

    // 선택된 위치 정보 찾기
    const selectedLoc = this.locations.find(loc => loc.value === this.selectedLocation);
    if (!selectedLoc) return;

    // 새로운 POI 마커 추가
    if (selectedLoc.coordinates) {
      this.currentDataSource = new Cesium.CustomDataSource('poi');

      const poiEntity = new Cesium.Entity({
        position: Cesium.Cartesian3.fromDegrees(
          selectedLoc.coordinates.lng,
          selectedLoc.coordinates.lat
        ),
        billboard: {
          image: 'assets/images/marker.png',
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
          scale: 0.5
        },
        label: {
          text: selectedLoc.name,
          font: '14px sans-serif',
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.TOP,
          pixelOffset: new Cesium.Cartesian2(0, -30),
          heightReference: Cesium.HeightReference.CLAMP_TO_GROUND
        }
      });

      this.currentDataSource.entities.add(poiEntity);
      this.viewer.dataSources.add(this.currentDataSource);
    }

    // WMS 타입인 경우
    if (selectedLoc.type === 'wms') {
      const bounds = REGION_BOUNDS[selectedLoc.value];
      if (bounds) {
        this.addBoundingBox(bounds);

        const defaultLayer = this.availableLayers.find(layer =>
          layer.admin_area_eng_name === selectedLoc.value &&
          layer.time_step === 'max'
        );

        if (defaultLayer) {
          this.selectedDuration = defaultLayer.duration;
          this.selectedRainfall = defaultLayer.rainfall;
          this.analyzeFlood();
        }

        this.viewer.camera.flyTo({
          destination: Cesium.Rectangle.fromDegrees(
            bounds.west,
            bounds.south,
            bounds.east,
            bounds.north
          ),
          duration: 1
        });
      }
    }
  }
  analyzeFlood() {
    // 기존 레이어 제거
    this.removeWmsLayer();
    debugger;
    const selectedLoc = this.locations.find(loc => loc.value === this.selectedLocation);
    if (!selectedLoc || selectedLoc.type !== 'wms') return;

    let layerName: string;

    // selectedLocation이 'ph'인 경우 특별 처리
    if (this.selectedLocation === 'ph') {
      if (!this.selectedTime) {
        console.warn('selectedTime이 설정되지 않았습니다.');
        return;
      }
      // ph인 경우 overflow_h_ + selectedTime 형태로 레이어명 생성
      layerName = `floorcity:overflow_h_${this.selectedTime}`;
    } else {
      // 기존 로직: 일반적인 flood_sim 레이어
      layerName = `floorcity:flood_sim_${selectedLoc.value}_${this.selectedDuration}_${this.selectedRainfall}_max`;
    }

    // WMS 레이어 추가
    const wmsUrl = environment.geoserver + '/floorcity/wms';

    const bounds = REGION_BOUNDS[selectedLoc.value];
    if (!bounds) return;

    const layer = new Cesium.WebMapServiceImageryProvider({
      url: wmsUrl,
      layers: layerName,
      parameters: {
        service: 'WMS',
        version: '1.1.0',
        request: 'GetMap',
        styles: '',
        format: 'image/png',
        transparent: true
      }
    });

    const addedLayer = this.viewer.imageryLayers.addImageryProvider(layer);

    // wmsLayers 배열 업데이트 (ph인 경우와 일반 경우 구분)
    if (this.selectedLocation === 'ph') {
      this.wmsLayers = [{
        location: selectedLoc.value,
        duration: null,  // ph인 경우 duration은 null
        rainfall: null,  // ph인 경우 rainfall은 null
        time: this.selectedTime,  // time 속성 추가
        layer: addedLayer
      }];
    } else {
      this.wmsLayers = [{
        location: selectedLoc.value,
        duration: this.selectedDuration,
        rainfall: this.selectedRainfall,
        layer: addedLayer
      }];
    }

    this.activeLayer = layerName;

    of(null)
      .pipe(delay(4000)) // 4초 지연
      .subscribe(() => {
        // console.log('End sleep after 4 seconds!');
        if (selectedLoc.value === 'ph') {
          // ph인 경우 시간 정보 설정
          analyzeFlood.selectedTime = this.selectedTime;
        } else {
          // 일반적인 경우 강우 정보 설정
          analyzeFlood.rainDuration = this.selectedDuration;
          analyzeFlood.rainFall = this.selectedRainfall;
        }
      });
  }


    onLayerChange() {
        // 선택값 변경 시에는 레이어를 바로 변경하지 않음
      console.log(`Selected: Duration ${this.selectedDuration}min, Rainfall ${this.selectedRainfall}mm`);
      this.analyzeFlood();
    }

    // 바운딩 박스 엔티티를 저장할 변수
    private boundingBoxEntity: any = null;

    // 바운딩 박스 추가 메서드
    private addBoundingBox(bounds: { west: number; south: number; east: number; north: number }) {
        // 기존 바운딩 박스 제거
        this.removeBoundingBox();

        // 새로운 바운딩 박스 생성
        // this.boundingBoxEntity = this.viewer.entities.add({
        //   rectangle: {
        //     coordinates: Cesium.Rectangle.fromDegrees(bounds.west, bounds.south, bounds.east, bounds.north),
        //     material: Cesium.Color.BLUE.withAlpha(0.2),  // 박스 내부 색상
        //     outline: true,
        //     outlineColor: Cesium.Color.BLUE,  // 테두리 색상
        //     outlineWidth: 2,
        //     height: 0,  // 지표면에 붙이기
        //     classificationType: Cesium.ClassificationType.TERRAIN
        //   }
        // });
    }

    // 바운딩 박스 제거 메서드
    private removeBoundingBox() {
        if (this.boundingBoxEntity) {
            this.viewer.entities.remove(this.boundingBoxEntity);
            this.boundingBoxEntity = null;
        }
    }

    private calculateBounds(coordinates: number[][]): { west: number; south: number; east: number; north: number } {
        let west = Infinity;
        let south = Infinity;
        let east = -Infinity;
        let north = -Infinity;

        coordinates.forEach(coord => {
            west = Math.min(west, coord[0]);
            south = Math.min(south, coord[1]);
            east = Math.max(east, coord[0]);
            north = Math.max(north, coord[1]);
        });

        return { west, south, east, north };
    }

    private getFeaturesByLocation(location: string): GeoJSONFeature[] {
        const allFeatures = [
            // 내덕 데이터
            { "type": "Feature", "geometry": { "type": "LineString", "coordinates": [[127.47331215345496, 36.659158667829544], [127.47544097390298, 36.66008424193738], [127.4764591054216, 36.65897355300798], [127.47840281104804, 36.65980656970503], [127.47831025363726, 36.66031563546434], [127.47946722127206, 36.660732143812865], [127.48006884444214, 36.660685865107475], [127.4830769602926, 36.662490734617755], [127.48386369828427, 36.66286096426089], [127.48386369828427, 36.6633700300202], [127.48432648533819, 36.663277472609415], [127.48437276404358, 36.662999800377065], [127.48645530578621, 36.66415676801186], [127.48719576507249, 36.660870979929044], [127.48830645400189, 36.660500750285905], [127.48858412623423, 36.661009816045215], [127.48923202810971, 36.660778422518256], [127.49006504480677, 36.66008424193738], [127.49048155315529, 36.659899127115814], [127.49108317632539, 36.660269356758945], [127.49126829114695, 36.660685865107475], [127.49228642266557, 36.660269356758945], [127.49348966900575, 36.65980656970503], [127.49413757088125, 36.659991684526595], [127.49464663664055, 36.660778422518256], [127.49501686628369, 36.660454471580515], [127.49547965333761, 36.659991684526595], [127.49612755521309, 36.66003796323199], [127.49659034226701, 36.65934378265111], [127.49677545708857, 36.65901983171337], [127.4983489330719, 36.65841820854328], [127.49904311365277, 36.65823309372171], [127.5000612451714, 36.65744635573005], [127.5005703109307, 36.65665961773839], [127.50098681927922, 36.65624310938986], [127.5016809998601, 36.65564148621977], [127.5022363443248, 36.65443823987959], [127.50293052490568, 36.65369778059332], [127.50371726289734, 36.6526796490747], [127.50422632865664, 36.651430124029126], [127.50422632865664, 36.65096733697521], [127.50404121383508, 36.649949205456586], [127.50348586937038, 36.648792237821795], [127.50306936102186, 36.648375729473265], [127.50269913137872, 36.648236893357094], [127.50237518044098, 36.648144335946306], [127.50191239338706, 36.648375729473265], [127.50103309798462, 36.649440139697276], [127.50033891740374, 36.649902926751196], [127.49973729423364, 36.649949205456586], [127.49899683494738, 36.649810369340415], [127.49825637566111, 36.64948641840267], [127.4977473099018, 36.648884795232576], [127.49765475249102, 36.648560844294835], [127.4977473099018, 36.64948641840267], [127.49700685061553, 36.65031943509972], [127.49603499780231, 36.65022687768894], [127.49543337463221, 36.650643386037466], [127.49242525878175, 36.650365713805115], [127.49112945503077, 36.64999548416198], [127.48974109386903, 36.649902926751196], [127.48881551976119, 36.64971781192963], [127.4887692410558, 36.65096733697521], [127.48900063458275, 36.646802253489945], [127.48890807717197, 36.64518249880123], [127.48668669931317, 36.64513622009584], [127.48645530578621, 36.64666341737377], [127.48640902708082, 36.64518249880123], [127.48432648533819, 36.6453676136228], [127.4837248621681, 36.64499738397967], [127.48326207511418, 36.6453676136228], [127.48266045194408, 36.64684853219534], [127.482058828774, 36.647635270186996], [127.47895815551274, 36.65175407496687], [127.477569794351, 36.65332755095019], [127.47604259707306, 36.65582660104134], [127.47502446555445, 36.65707612608692], [127.47442284238436, 36.65795542148936], [127.47345098957113, 36.65925122524033], [127.47377494050887, 36.65934378265111]] }, "properties": { "id": null, "경로명": "내덕_완료" } },
            // 석남천 데이터
            { "type": "Feature", "geometry": { "type": "LineString", "coordinates": [[127.43591895949844, 36.63546397066896], [127.43624291043618, 36.63615815124984], [127.43592644392515, 36.637967885637494], [127.43997539405541, 36.637931336686876], [127.4406393874484, 36.63777790593855], [127.43585434394748, 36.637967885637494], [127.440593108743, 36.63782418464394], [127.44073194485918, 36.63865720134099], [127.4367519761955, 36.64189671071841], [127.435039664096, 36.64208182553998], [127.43212410565631, 36.641757874602234], [127.42828384629189, 36.64232993428667], [127.4279954463812, 36.64236598427551], [127.42817569632538, 36.64236598427551], [127.43188884517551, 36.64182523444297], [127.42792334640353, 36.642257834309], [127.42564508690147, 36.64018439861891], [127.42518229984755, 36.63902743098412], [127.42499718502599, 36.63870348004638], [127.42485834890981, 36.63884231616255], [127.42471951279363, 36.64050834955666], [127.4243492831505, 36.641804153307625], [127.42356254515884, 36.642544612593895], [127.42323684785482, 36.64269043417504], [127.42305659791064, 36.64283463413038], [127.42249813493483, 36.645321334917405], [127.42259069234561, 36.64624690902524], [127.42087838024612, 36.64629318773063], [127.41995280613828, 36.6464783025522], [127.41944374037898, 36.645922958087496], [127.4187032810927, 36.643007399647814], [127.41861072368192, 36.642035546834585], [127.41842560886036, 36.64115625143214], [127.41837933015496, 36.64060090696744], [127.41842560886036, 36.63976789027039], [127.41842560886036, 36.63898115227873], [127.41842560886036, 36.63851836522481], [127.41842560886036, 36.63782418464394], [127.41911978944123, 36.63763906982237], [127.41916606814662, 36.63708372535767], [127.41995280613828, 36.63620442995523], [127.4203693144868, 36.63569536419592], [127.4209246589515, 36.6357879216067], [127.42106349506768, 36.63666721700914], [127.42222046270248, 36.63680605312532], [127.422636971051, 36.63625070866062], [127.42291464328336, 36.63592675772288], [127.42342370904267, 36.63606559383905], [127.42342370904267, 36.63574164290131], [127.4237476599804, 36.63486234749887], [127.42425672573972, 36.63444583915034], [127.42471951279363, 36.63361282245329], [127.42532113596373, 36.632733527050846], [127.42578392301765, 36.631854231648404], [127.42675577583087, 36.630836100129784], [127.42749623511715, 36.630373313075864], [127.42832925181419, 36.62972541120038], [127.42916226851125, 36.629679132494985], [127.43045807226221, 36.630558427897434], [127.43175387601318, 36.632131903880754], [127.43263317141563, 36.63259469093467], [127.43314223717493, 36.633011199283196], [127.43341990940729, 36.633242592810156], [127.43490082797982, 36.633011199283196], [127.43601151690922, 36.632733527050846], [127.43633546784696, 36.63259469093467], [127.43633546784696, 36.63305747798859], [127.4361503530254, 36.63472351138269], [127.43601151690922, 36.63588047901748]] }, "properties": { "id": null, "경로명": "석남천_완료" } }
        ]

        return allFeatures.filter(feature => {
            if (location === 'naeduck') return feature.properties.경로명 === '내덕_완료';
            if (location === 'seoknam') return feature.properties.경로명 === '석남천_완료';
            return false;
        });
    }

    onClose() {
        const element = document.getElementById('map');
        element.style.display = 'none';
    }

    showStatsPopup() {
        this.isPopupVisible = !this.isPopupVisible;
    }
  closeModal(event: MouseEvent) {
    if ((event.target as HTMLElement).classList.contains('close-button')) {
      // 팝업 숨기기
      this.isPopupVisible = false;

      // WMS 레이어 제거
      this.removeWmsLayer();
      this.activeLayer = null;

      // 모든 DataSource 제거 (POI 포함)
      this.viewer.dataSources.removeAll();
      this.currentDataSource = null;

      // 선택된 위치 초기화
      this.selectedLocation = null;
    }
  }
}

import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { GlobalEvtService } from '../global-evt.service';

interface CctvPoint {
  location: string;
  max_lon: number;
  max_lat: number;
  min_lon: number;
  min_lat: number;
  url: string;
}
declare const Cesium: any;

@Component({
  selector: 'app-cctv-poi',
  templateUrl: './cctv-poi.component.html',
  styleUrls: ['./cctv-poi.component.css']
})
export class CctvPoiComponent implements OnInit, OnDestroy {
  @Input() viewer: any;

  public cctvPoints: CctvPoint[] = [
    {
      "location": "인제 용대리",
      "max_lon": 38.22501,
      "max_lat": 128.3706,
      "min_lon": 38.22093,
      "min_lat": 128.3648,
      "url": "http://cctvsec.ktict.co.kr/71609/2akF8I/LgNrb1H95Gr1gLy96d7prAjc535GFb2KEUuHCiMfP8pSqgghJU/WYJiE8w+nQkjrjJoDa4ccTWDOiEQ=="
    },
    {
      "location": "인제 한계교차로",
      "max_lon": 38.14038,
      "max_lat": 128.255752,
      "min_lon": 38.13808,
      "min_lat": 128.2528,
      "url": "http://cctvsec.ktict.co.kr/9051/Uvqj3auMbEmfUH7jIsyoUtpWnKgVmQS7T9eh/85KaSihasQ0C0LTygxINb8y2yX0fBxeLCJPMrwR34XsSPqC0Q=="
    },
    {
      "location": "덕산작업대기소",
      "max_lon": 38.10306,
      "max_lat": 128.19267,
      "min_lon": 38.09459,
      "min_lat": 128.1775,
      "url": "http://cctvsec.ktict.co.kr/71556/55hwd25/NcvALX1mh2xK/5Sn4XypBJPHl/hyG6UQZa8kDqO+bHtjWoLYjTerZYBc7b+Tg0ECx6z7ZiUW52wD1w=="
    },
    {
      "location": "인제내린교",
      "max_lon": 37.97455,
      "max_lat": 128.32294,
      "min_lon": 37.96153,
      "min_lat": 128.2911,
      "url": "http://cctvsec.ktict.co.kr/9053/3Nw3qCaVty5P8gMJct+adjtZrGcEiNJtA8Swi2gUIxfTkKw1eKMHmJY781VlWPFTz4VgDQ2HHY4OXaEAjd3abXVHY9tPPjD4dKIfyxI7kZE="
    },
    {
      "location": "인제IC교차로",
      "max_lon": 37.92503,
      "max_lat": 128.29215,
      "min_lon": 37.92242,
      "min_lat": 128.2899,
      "url": "http://cctvsec.ktict.co.kr/73185/qSMM6lS00Qw0GkpEv+GcP4NBFxht+ey+r7Zq1wjtoQmhGQ/EH9/8qfHEMT9tryLmRzRBrxWqmRXdUCSi/ryN1Q=="
    },
    {
      "location": "인제한계리",
      "max_lon": 38.12262,
      "max_lat": 128.33181,
      "min_lon": 38.11698,
      "min_lat": 128.3239,
      "url": "http://cctvsec.ktict.co.kr/71721/inor+zBel9QnhSL3NfkgACogjkYON8dE4R3fnbzWHktwSYuYY3bE2qvOZbwg/E/ZrXcZ16bpeGnwRvdYtMkWMaoDcVviJIsvTT8wJQ8+DNw="
    },
    {
      "location": "청주 서촌교",
      "max_lon": 36.66,
      "max_lat": 127.4,
      "min_lon": 36.654,
      "min_lat": 127.392,
      "url": "hhttp://cctvsec.ktict.co.kr/73498/nmw7dMTFuNKVsYnX6xs3YvlDH3yu7MAiKvx+T8S+/5DLW/Qn/sdwTgkyA8Ku+8Ty5FrwPP6MUFr7BcpdpclKpKWxfpaD1MPzJZDCx+/+qbU="
    },
    {
      "location": "청주 금의육교",
      "max_lon": 36.638,
      "max_lat": 127.394,
      "min_lon": 36.63,
      "min_lat": 127.386,
      "url": "http://cctvsec.ktict.co.kr/71833/lHLm/1lLimEK3/M2RG0eBP16MuKUkvbvbshIqRcHHGBt+NIiWydOYhF+9qibOpPGmfixZDFSEwDzY+22txcso6DllfWiceyo5/XnyPCX0K0="
    },
    {
      "location": "청주 강상촌분기점",
      "max_lon": 36.623,
      "max_lat": 127.402,
      "min_lon": 36.616,
      "min_lat": 127.393,
      "url": "http://cctvsec.ktict.co.kr/71953/xINlgRLZxl2OvvrfLUPtH5RQEt4zNYyoqoNIE2IjF6Rf9p0QSsKHBRy36jT9y+q6++SCp9C8tC9Fvxtxx5JeaPOg94WUmAV1f1JNiN3YpUc="
    },
    {
      "location": "청주 석곡분기점",
      "max_lon": 36.613,
      "max_lat": 127.418,
      "min_lon": 36.605,
      "min_lat": 127.409,
      "url": "http://cctvsec.ktict.co.kr/71954/V+yj+D1hQR/jvXa1kXTD79gg3jeGozJIpGweP7lG4voiUQ6DynHKYiH2Tdf2BtrJsGxYEFCduHD1kuW44muLo4ZwcswfJOInjNEwnIhRtfI="
    },
    {
      "location": "청주 석곡동",
      "max_lon": 36.61,
      "max_lat": 127.432,
      "min_lon": 36.6,
      "min_lat": 127.424,
      "url": "http://cctvsec.ktict.co.kr/72266/F5t1lF3cNcIS+VTDSqrDZNGURE5CAT+5AsENZCrPiUT0kyJupDYjmlO0rKxhmMQ9kS908tkyBq5q06VxjQNjsqqAJaSKg6Ues+n6D/X0ofM="
    }
  ];

  private cctvEntities: { [key: string]: any } = {};
  showCctvPoints: boolean = false;
  isModalVisible: boolean = false;
  selectedCctv: CctvPoint | null = null;

  constructor(public globalEvtSvc: GlobalEvtService) {
    globalEvtSvc.cctvEvt.subscribe(p => {
      if (p === 'cctvOpen') {
        // this.showCctvPoints = !this.showCctvPoints;
        // this.toggleCctvPoints();
        this.showStatsModal();
      }
    })
  }

  ngOnInit() {
    if (this.showCctvPoints) {
      this.showCctvs();
    }
  }

  ngOnDestroy() {
    this.hideCctvs();
  }

  showStatsModal() {
    this.isModalVisible = true;
    this.selectedCctv = null;  // 모달 열 때 선택된 CCTV 초기화
  }

  selectCctv(cctv: CctvPoint) {
    this.selectedCctv = cctv;
    const centerLon = (cctv.max_lat + cctv.min_lat) / 2;
    const centerLat = (cctv.max_lon + cctv.min_lon) / 2;

    // 선택된 CCTV로 카메라 이동
    // this.viewer.camera.flyTo({
    //   destination: Cesium.Cartesian3.fromDegrees(centerLon, centerLat, 1000),
    //   duration: 1
    // });
    // window.popup
    // window.open(cctv.url, '_blank');
  }

  toggleCctvPoints() {
    if (this.showCctvPoints) {
      this.showCctvs();
    } else {
      this.hideCctvs();
    }
  }

  private showCctvs() {
    if (!this.viewer) return;

    this.cctvPoints.forEach(cctv => {
      const centerLon = (cctv.max_lat + cctv.min_lat) / 2;
      const centerLat = (cctv.max_lon + cctv.min_lon) / 2;

      const entity = this.viewer.entities.add({
        position: Cesium.Cartesian3.fromDegrees(centerLon, centerLat),
        point: {
          pixelSize: 12,
          color: Cesium.Color.fromCssColorString('#4a90e2'),
          outlineColor: Cesium.Color.WHITE,
          outlineWidth: 2,
          heightReference: Cesium.HeightReference.CLAMP_TO_GROUND
        },
        label: {
          text: cctv.location,
          font: '14px Pretendard',
          style: Cesium.LabelStyle.FILL_AND_OUTLINE,
          outlineWidth: 2,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          pixelOffset: new Cesium.Cartesian2(0, -15),
          heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
          fillColor: Cesium.Color.WHITE,
          outlineColor: Cesium.Color.fromCssColorString('#323438'),
          backgroundColor: Cesium.Color.fromCssColorString('#323438').withAlpha(0.7),
          showBackground: true,
          backgroundPadding: new Cesium.Cartesian2(7, 5)
        }
      });

      entity.cctvData = cctv;
      this.cctvEntities[cctv.location] = entity;
    });

    this.viewer.screenSpaceEventHandler.setInputAction((click: any) => {
      const pickedObject = this.viewer.scene.pick(click.position);
      if (Cesium.defined(pickedObject) && pickedObject.id && pickedObject.id.cctvData) {
        this.selectedCctv = pickedObject.id.cctvData;
        this.isModalVisible = true;
      }
    }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
  }

  private hideCctvs() {
    if (!this.viewer) return;

    Object.values(this.cctvEntities).forEach(entity => {
      if (entity && this.viewer.entities.contains(entity)) {
        this.viewer.entities.remove(entity);
      }
    });
    this.cctvEntities = {};
  }

  closeModal(event: MouseEvent) {
    if (
      (event.target as HTMLElement).classList.contains('modal') ||
      (event.target as HTMLElement).classList.contains('close-button')
    ) {
      this.isModalVisible = false;
      this.selectedCctv = null;
    }
  }
}

import { Component, Input, OnInit, OnDestroy, ViewChild, ElementRef, ChangeDetectorRef } from '@angular/core';
import { GlobalEvtService } from '../../../../global-evt.service';
import Hls from 'hls.js';


interface CctvPoint {
  location: string;
  max_lon: number;
  max_lat: number;
  min_lon: number;
  min_lat: number;
  url_fir: string;
  url: string;
}
declare const Cesium: any;

@Component({
  selector: 'app-popup-cctv-poi',
  templateUrl: './cctv-poi.component.html',
  styleUrls: ['./cctv-poi.component.css']
})


export class PopupCctvPoiComponent implements OnInit, OnDestroy {
  @ViewChild('player', { static: false }) playerRef!: ElementRef<HTMLVideoElement>;
  private hls?: Hls;

  
  //constructor(private cd: ChangeDetectorRef) {}

  @Input() viewer: any;

  public cctvPoints: CctvPoint[] = [
    {
      "location": "보람지하차도 위",
      "max_lon": 38.22501,
      "max_lat": 128.3706,
      "min_lon": 38.22093,
      "min_lat": 128.3648,
      "url_fir": "https://cctvsec.ktict.co.kr/5678/kpyOLH8sshjZ2LqoAwf1HJv7x1+ldqxWiVPl76UQe/mFXHZDfLOE296qumWj1Eua7zTyKKak+vn5DLZIG9XduM+UT+biflbmhMUW//kygHw=",
      "url": "https://www.utic.go.kr/jsp/map/cctvStream.jsp?cctvid=E420019&cctvname=%25EB%25B3%25B4%25EB%259E%258C%25EC%25A7%2580%25ED%2595%2598%25EC%25B0%25A8%25EB%258F%2584%2520%25EC%259C%2584&kind=Z1&cctvip=undefined&cctvch=undefined&id=20220727000000000011&cctvpasswd=undefined&cctvport=undefined&minX=127.24298373685927&minY=36.42898932317482&maxX=127.39040002378222&maxY=36.497091938784706"
    }
    // {
    //   "location": "인제 한계교차로",
    //   "max_lon": 38.14038,
    //   "max_lat": 128.255752,
    //   "min_lon": 38.13808,
    //   "min_lat": 128.2528,
    //   "url_fir": "https://openapi.its.go.kr:9443/cctvInfo?apiKey=f2175151e16f4365a3ec5b1ecb489346&type=its&cctvType=2&minX=128.252791&maxX=128.255752&minY=38.138076&maxY=38.140379&getType=json",
    //   "url": "https://openapi.its.go.kr:9443/cctvInfo?apiKey=f2175151e16f4365a3ec5b1ecb489346&type=its&cctvType=2&minX=128.252791&maxX=128.255752&minY=38.138076&maxY=38.140379&getType=json"
    // },
    // {
    //   "location": "덕산작업대기소",
    //   "max_lon": 38.10306,
    //   "max_lat": 128.19267,
    //   "min_lon": 38.09459,
    //   "min_lat": 128.1775,
    //   "url_fir": "https://openapi.its.go.kr:9443/cctvInfo?apiKey=f2175151e16f4365a3ec5b1ecb489346&type=its&cctvType=2&minX=128.177483&maxX=128.192666&minY=38.094590&maxY=38.103064&getType=json",
    //   "url": "https://openapi.its.go.kr:9443/cctvInfo?apiKey=f2175151e16f4365a3ec5b1ecb489346&type=its&cctvType=2&minX=128.177483&maxX=128.192666&minY=38.094590&maxY=38.103064&getType=json"
    // },
    // {
    //   "location": "인제내린교",
    //   "max_lon": 37.97455,
    //   "max_lat": 128.32294,
    //   "min_lon": 37.96153,
    //   "min_lat": 128.2911,
    //   "url_fir": "https://openapi.its.go.kr:9443/cctvInfo?apiKey=f2175151e16f4365a3ec5b1ecb489346&type=its&cctvType=1&minX=128.291087&maxX=128.322935&minY=37.961528&maxY=37.974552&getType=json",
    //   "url": "https://openapi.its.go.kr:9443/cctvInfo?apiKey=f2175151e16f4365a3ec5b1ecb489346&type=its&cctvType=1&minX=128.291087&maxX=128.322935&minY=37.961528&maxY=37.974552&getType=json"
    // },
    // {
    //   "location": "인제IC교차로",
    //   "max_lon": 37.92503,
    //   "max_lat": 128.29215,
    //   "min_lon": 37.92242,
    //   "min_lat": 128.2899,
    //   "url_fir": "https://openapi.its.go.kr:9443/cctvInfo?apiKey=f2175151e16f4365a3ec5b1ecb489346&type=its&cctvType=2&minX=128.289855&maxX=128.292151&minY=37.922423&maxY=37.92503&getType=json",
    //   "url": "https://openapi.its.go.kr:9443/cctvInfo?apiKey=f2175151e16f4365a3ec5b1ecb489346&type=its&cctvType=2&minX=128.289855&maxX=128.292151&minY=37.922423&maxY=37.92503&getType=json"
    // },
    // {
    //   "location": "인제한계리",
    //   "max_lon": 38.12262,
    //   "max_lat": 128.33181,
    //   "min_lon": 38.11698,
    //   "min_lat": 128.3239,
    //   "url_fir": "https://openapi.its.go.kr:9443/cctvInfo?apiKey=f2175151e16f4365a3ec5b1ecb489346&type=its&cctvType=1&minX=128.323919&maxX=128.331809&minY=38.116982&maxY=38.122616&getType=json",
    //   "url": "https://openapi.its.go.kr:9443/cctvInfo?apiKey=f2175151e16f4365a3ec5b1ecb489346&type=its&cctvType=1&minX=128.323919&maxX=128.331809&minY=38.116982&maxY=38.122616&getType=json"
    // },
    // {
    //   "location": "청주 서촌교",
    //   "max_lon": 36.66,
    //   "max_lat": 127.4,
    //   "min_lon": 36.654,
    //   "min_lat": 127.392,
    //   "url_fir": "https://openapi.its.go.kr:9443/cctvInfo?apiKey=f2175151e16f4365a3ec5b1ecb489346&type=its&cctvType=1&minX=127.392&maxX=127.4&minY=36.654&maxY=36.66&getType=json",
    //   "url": "https://openapi.its.go.kr:9443/cctvInfo?apiKey=f2175151e16f4365a3ec5b1ecb489346&type=its&cctvType=1&minX=127.392&maxX=127.4&minY=36.654&maxY=36.66&getType=json"
    // },
    // {
    //   "location": "청주 금의육교",
    //   "max_lon": 36.638,
    //   "max_lat": 127.394,
    //   "min_lon": 36.63,
    //   "min_lat": 127.386,
    //   "url_fir": "https://openapi.its.go.kr:9443/cctvInfo?apiKey=f2175151e16f4365a3ec5b1ecb489346&type=its&cctvType=1&minX=127.386&maxX=127.394&minY=36.63&maxY=36.638&getType=json",
    //   "url": "https://openapi.its.go.kr:9443/cctvInfo?apiKey=f2175151e16f4365a3ec5b1ecb489346&type=its&cctvType=1&minX=127.386&maxX=127.394&minY=36.63&maxY=36.638&getType=json"
    // },
    // {
    //   "location": "청주 강상촌분기점",
    //   "max_lon": 36.623,
    //   "max_lat": 127.402,
    //   "min_lon": 36.616,
    //   "min_lat": 127.393,
    //   "url_fir": "https://openapi.its.go.kr:9443/cctvInfo?apiKey=f2175151e16f4365a3ec5b1ecb489346&type=its&cctvType=1&minX=127.3930&maxX=127.402&minY=36.616&maxY=36.623&getType=json",
    //   "url": "https://openapi.its.go.kr:9443/cctvInfo?apiKey=f2175151e16f4365a3ec5b1ecb489346&type=its&cctvType=1&minX=127.3930&maxX=127.402&minY=36.616&maxY=36.623&getType=json"
    // },
    // {
    //   "location": "청주 석곡분기점",
    //   "max_lon": 36.613,
    //   "max_lat": 127.418,
    //   "min_lon": 36.605,
    //   "min_lat": 127.409,
    //   "url_fir": "https://openapi.its.go.kr:9443/cctvInfo?apiKey=f2175151e16f4365a3ec5b1ecb489346&type=its&cctvType=1&minX=127.4090&maxX=127.418&minY=36.605&maxY=36.613&getType=json",
    //   "url": "https://openapi.its.go.kr:9443/cctvInfo?apiKey=f2175151e16f4365a3ec5b1ecb489346&type=its&cctvType=1&minX=127.4090&maxX=127.418&minY=36.605&maxY=36.613&getType=json"
    // },
    // {
    //   "location": "청주 석곡동",
    //   "max_lon": 36.61,
    //   "max_lat": 127.432,
    //   "min_lon": 36.6,
    //   "min_lat": 127.424,
    //   "url_fir": "https://openapi.its.go.kr:9443/cctvInfo?apiKey=f2175151e16f4365a3ec5b1ecb489346&type=its&cctvType=1&minX=127.4240&maxX=127.4320&minY=36.6000&maxY=36.6100&getType=json",
    //   "url": "https://openapi.its.go.kr:9443/cctvInfo?apiKey=f2175151e16f4365a3ec5b1ecb489346&type=its&cctvType=1&minX=127.4240&maxX=127.4320&minY=36.6000&maxY=36.6100&getType=json"
    // }
  ];

  private cctvEntities: { [key: string]: any } = {};
  showCctvPoints: boolean = false;
  isPopupVisible: boolean = false;
  selectedCctv: CctvPoint | null = null;

  constructor(public globalEvtSvc: GlobalEvtService) {
    globalEvtSvc.cctvEvt.subscribe(p => {
      if (p === 'cctvOpen') {
        // this.showCctvPoints = !this.showCctvPoints;
        // this.toggleCctvPoints();
        this.showStatsPopup();
      }
    })
  }

  ngOnInit() {
    if (this.showCctvPoints) {
      this.showCctvs();
    }

    this.globalEvtSvc.DeptNameEvt.subscribe((evt) => {
      this.isPopupVisible = false;
      this.selectedCctv = null;
    });

    this.globalEvtSvc.menuEvt.subscribe((evt) => {
      if(evt == 'popupCctvPoi') {
        this.isPopupVisible = !this.isPopupVisible;
      }
      else {
        this.isPopupVisible = false;
      }
    })
  }

  ngOnDestroy() {
    this.hideCctvs();
  }

  showStatsPopup() {
    this.isPopupVisible = !this.isPopupVisible;
    this.selectedCctv = null;  // 모달 열 때 선택된 CCTV 초기화
  }

  selectCctv(cctv: CctvPoint) {
    this.selectedCctv = cctv;
    //this.playHls(cctv.url);
    this.loadCCTVVideoUrlFromUTIC(cctv.url);
    //setTimeout(() => this.playHls(cctv.url), 0);
    const centerLon = (cctv.max_lat + cctv.min_lat) / 2;
    const centerLat = (cctv.max_lon + cctv.min_lon) / 2;
    //this.fetchCctvInfo(this.selectedCctv);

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



private playHls(src: string) {
  const video = this.playerRef?.nativeElement;
  if (!video) return;

  // 안전 장치
  video.muted = true;
  video.autoplay = true;
  video.playsInline = true;
  video.crossOrigin = 'anonymous';

  // 이전 인스턴스 정리
  this.hls?.destroy();
  this.hls = undefined;

  if (Hls.isSupported()) {
    this.hls = new Hls({
      // 필요한 경우 열어주세요
      // xhrSetup: xhr => { xhr.withCredentials = true; }
      // enableWorker: true,
      // lowLatencyMode: true,
    });
    this.hls.loadSource(src);
    this.hls.attachMedia(video);
    this.hls.on(Hls.Events.MANIFEST_PARSED, () => {
      video.play().catch(() => {});
    });
    this.hls.on(Hls.Events.ERROR, (_, data) => {
      console.error('HLS error', data);
    });
  } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
    // Safari
    video.src = src;
    video.addEventListener('loadedmetadata', () => video.play().catch(() => {}), { once: true });
  } else {
    console.error('HLS not supported in this browser');
  }
}
  async fetchCctvInfo(cctv: CctvPoint ) { 


    // this.isLoading = true;
    try {
        const response = await fetch(cctv.url_fir, {
            method: 'GET',
            headers: {
                'Content-type': 'application/json',
            },
        });
        if (!response.ok) {
            throw new Error(`Error: ${response.status}`);
        }
        const responseData = await response.json();
        console.log(responseData); 

        // const parsedData = JSON.parse(responseData);
        cctv.url = responseData.response.data.cctvurl;
        console.log("CCTV URL:", cctv.url);

        const videoElement = document.querySelector("video");
        if (videoElement) {
            videoElement.src = cctv.url;
        }

    } catch (error) {
        console.error('Fetch error:', error);
    }
    // finally {
    //     console.error('Fetch error:', '11');
    // }
  }
  async loadCCTVVideoUrlFromUTIC(pageUrl: string) {
    try {
      const response = await fetch(pageUrl, {
        method: "GET",
        mode: "cors", // CORS 문제 시 'no-cors'로도 시도 (그러나 이 경우 HTML 파싱 불가)
      });
  
      const htmlText = await response.text();
  
      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlText, 'text/html');
  
      // 1. <video> 태그 안의 <source src="...">에서 추출
      const sourceEl = doc.querySelector('video source');
      const videoUrl = sourceEl?.getAttribute('src');
  
      if (videoUrl) {
        console.log('📺 CCTV video URL:', videoUrl);
        this.playHls(videoUrl);  // 기존 함수 호출
      } else {
        console.error('❌ CCTV video src not found!');
      }
    } catch (e) {
      console.error('🚨 Failed to fetch CCTV video URL:', e);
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
        this.isPopupVisible = !this.isPopupVisible;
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

  closePopup(event: MouseEvent) {
    if (
      (event.target as HTMLElement).classList.contains('popup') ||
      (event.target as HTMLElement).classList.contains('close-button')
    ) {
      this.isPopupVisible = !this.isPopupVisible;
      this.selectedCctv = null;
      this.hls?.destroy();
      this.hls = undefined;
      this.selectedCctv = undefined;
    }
  }
}

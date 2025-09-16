import { Component, OnInit, Input } from '@angular/core';
import { GlobalEvtService } from '../../../global-evt.service';

declare const Cesium: any;

@Component({
  selector: 'app-sinkhole',
  templateUrl: './sinkhole.component.html',
  styleUrls: ['./sinkhole.component.css']
})
export class SinkholeComponent implements OnInit {
  @Input() viewer: any;
  
  isPopupVisible = false;
  isSafetyGradePopupVisible = false;
  showCCTVPlayer = false;
  selectedLocation = '';
  selectedSinkholeData: any = null;
  roadDamageData: any[] = [];
  subsidenceData: any[] = [];
  groundwaterData: any[] = [];
  gnssData: any[] = [];
  sinkholePoiData: any[] = [];
  
  constructor(private globalEvtService: GlobalEvtService) { }

  ngOnInit(): void {
    this.globalEvtService.sinkholePopupEvt.subscribe(() => {
      this.showSinkholePopup();
    });
  }

  showSinkholePopup(): void {
    this.isPopupVisible = true;
    this.loadSinkholeData();
    this.displaySinkholePOIs();
  }

  closeModal(event: any): void {
    if (event.target.classList.contains('modal')) {
      this.isPopupVisible = false;
    }
  }

  private loadSinkholeData(): void {
    // Load road damage detection data (AI-WISE CCTV based)
    this.roadDamageData = [
      { location: '청주시 상당구', severity: '경미', detectedAt: '2024-01-15 14:30', type: '포트홀' },
      { location: '충주시 연수동', severity: '심각', detectedAt: '2024-01-15 16:45', type: '도로균열' }
    ];

    // Load subsidence prediction data (GNSS based)
    this.subsidenceData = [
      { location: '청주시 흥덕구', prediction: '2.3mm 침하예상', confidence: '85%', trend: '증가' },
      { location: '제천시 의림동', prediction: '1.8mm 침하예상', confidence: '72%', trend: '안정' }
    ];

    // Load groundwater level data
    this.groundwaterData = [
      { location: '청주 관측소', level: '-15.2m', change: '-0.3m', status: '주의' },
      { location: '충주 관측소', level: '-12.8m', change: '+0.1m', status: '정상' }
    ];

    // Load GNSS monitoring data
    this.gnssData = [
      { station: 'CJGN001', displacement: '2.1mm', direction: '동남쪽', quality: '양호' },
      { station: 'CJGN002', displacement: '0.8mm', direction: '남쪽', quality: '우수' }
    ];
  }

  onLocationChange(): void {
    this.loadSinkholeData();
  }

  displaySinkholePOIs(): void {
    if (!this.viewer) return;

    // 싱크홀 POI 데이터 설정
    this.sinkholePoiData = [
      {
        id: 'sinkhole_001',
        name: '용신동 싱크홀 위험지역',
        latitude: 36.646577,
        longitude: 127.48137,
        safetyGrade: 4,
        grades: {
          overall: 4,
          grade1: 1,
          grade2: 2, 
          grade3: 3,
          grade4: 4,
          grade5: 5,
          ground: 3,
          groundwater: 2,
          accidentHistory: 1
        },
        description: '용신동 지역 싱크홀 위험도 평가 결과',
        cctv: {
          id: 'cctv001',
          name: '용신동 도로감시 CCTV',
          streamUrl: 'http://210.99.70.120:1935/live/cctv001.stream/playlist.m3u8',
          status: '정상',
          installDate: '2023-03-15'
        }
      },
      {
        id: 'sinkhole_002',
        name: '서원구 모충동 위험지역',
        latitude: 36.645349,
        longitude: 127.478771,
        safetyGrade: 3,
        grades: {
          overall: 3,
          grade1: 2,
          grade2: 3, 
          grade3: 2,
          grade4: 3,
          grade5: 4,
          ground: 2,
          groundwater: 3,
          accidentHistory: 1
        },
        description: '모충동 지역 싱크홀 위험도 평가 결과',
        cctv: {
          id: 'cctv002',
          name: '모충동 교차로 CCTV',
          streamUrl: 'http://210.99.70.120:1935/live/cctv002.stream/playlist.m3u8',
          status: '정상',
          installDate: '2023-04-20'
        }
      },
      {
        id: 'sinkhole_003',
        name: '서원구 사직동 위험지역',
        latitude: 36.643852,
        longitude: 127.479725,
        safetyGrade: 2,
        grades: {
          overall: 2,
          grade1: 1,
          grade2: 2, 
          grade3: 2,
          grade4: 3,
          grade5: 2,
          ground: 2,
          groundwater: 1,
          accidentHistory: 1
        },
        description: '사직동 지역 싱크홀 위험도 평가 결과',
        cctv: {
          id: 'cctv003',
          name: '사직동 도로모니터링 CCTV',
          streamUrl: 'http://210.99.70.120:1935/live/cctv003.stream/playlist.m3u8',
          status: '정상',
          installDate: '2023-02-10'
        }
      },
      {
        id: 'sinkhole_004',
        name: '서원구 산남동 위험지역',
        latitude: 36.64269,
        longitude: 127.472342,
        safetyGrade: 5,
        grades: {
          overall: 5,
          grade1: 4,
          grade2: 5, 
          grade3: 5,
          grade4: 4,
          grade5: 5,
          ground: 5,
          groundwater: 4,
          accidentHistory: 3
        },
        description: '산남동 지역 고위험 싱크홀 지역',
        cctv: {
          id: 'cctv004',
          name: '산남동 위험지역 감시 CCTV',
          streamUrl: 'http://210.99.70.120:1935/live/cctv004.stream/playlist.m3u8',
          status: '정상',
          installDate: '2023-01-25'
        }
      },
      {
        id: 'sinkhole_005',
        name: '흥덕구 복대동 위험지역',
        latitude: 36.649993,
        longitude: 127.47456,
        safetyGrade: 3,
        grades: {
          overall: 3,
          grade1: 2,
          grade2: 3, 
          grade3: 3,
          grade4: 4,
          grade5: 2,
          ground: 3,
          groundwater: 2,
          accidentHistory: 2
        },
        description: '복대동 지역 싱크홀 위험도 평가 결과',
        cctv: {
          id: 'cctv005',
          name: '복대동 시설물 감시 CCTV',
          streamUrl: 'http://210.99.70.120:1935/live/cctv005.stream/playlist.m3u8',
          status: '정상',
          installDate: '2023-05-12'
        }
      },
      {
        id: 'sinkhole_006',
        name: '흥덕구 가경동 위험지역',
        latitude: 36.6519,
        longitude: 127.470223,
        safetyGrade: 1,
        grades: {
          overall: 1,
          grade1: 1,
          grade2: 1, 
          grade3: 2,
          grade4: 1,
          grade5: 1,
          ground: 1,
          groundwater: 1,
          accidentHistory: 1
        },
        description: '가경동 지역 저위험 지역',
        cctv: {
          id: 'cctv006',
          name: '가경동 안전구역 CCTV',
          streamUrl: 'http://210.99.70.120:1935/live/cctv006.stream/playlist.m3u8',
          status: '정상',
          installDate: '2023-06-08'
        }
      },
      {
        id: 'sinkhole_007',
        name: '흥덕구 신봉동 위험지역',
        latitude: 36.649224,
        longitude: 127.466795,
        safetyGrade: 2,
        grades: {
          overall: 2,
          grade1: 2,
          grade2: 2, 
          grade3: 1,
          grade4: 3,
          grade5: 2,
          ground: 2,
          groundwater: 2,
          accidentHistory: 1
        },
        description: '신봉동 지역 싱크홀 위험도 평가 결과',
        cctv: {
          id: 'cctv007',
          name: '신봉동 도로관찰 CCTV',
          streamUrl: 'http://210.99.70.120:1935/live/cctv007.stream/playlist.m3u8',
          status: '정상',
          installDate: '2023-03-30'
        }
      },
      {
        id: 'sinkhole_008',
        name: '서원구 개신동 위험지역',
        latitude: 36.643614,
        longitude: 127.4513,
        safetyGrade: 4,
        grades: {
          overall: 4,
          grade1: 3,
          grade2: 4, 
          grade3: 4,
          grade4: 5,
          grade5: 3,
          ground: 4,
          groundwater: 3,
          accidentHistory: 2
        },
        description: '개신동 지역 고위험 싱크홀 지역',
        cctv: {
          id: 'cctv008',
          name: '개신동 위험지역 CCTV',
          streamUrl: 'http://210.99.70.120:1935/live/cctv008.stream/playlist.m3u8',
          status: '정상',
          installDate: '2023-01-18'
        }
      },
      {
        id: 'sinkhole_009',
        name: '서원구 분평동 위험지역',
        latitude: 36.643896,
        longitude: 127.44642,
        safetyGrade: 3,
        grades: {
          overall: 3,
          grade1: 2,
          grade2: 3, 
          grade3: 4,
          grade4: 2,
          grade5: 3,
          ground: 3,
          groundwater: 3,
          accidentHistory: 1
        },
        description: '분평동 지역 싱크홀 위험도 평가 결과',
        cctv: {
          id: 'cctv009',
          name: '분평동 교통감시 CCTV',
          streamUrl: 'http://210.99.70.120:1935/live/cctv009.stream/playlist.m3u8',
          status: '정상',
          installDate: '2023-04-05'
        }
      },
      {
        id: 'sinkhole_010',
        name: '서원구 수곡동 위험지역',
        latitude: 36.644091,
        longitude: 127.441282,
        safetyGrade: 2,
        grades: {
          overall: 2,
          grade1: 1,
          grade2: 2, 
          grade3: 3,
          grade4: 2,
          grade5: 1,
          ground: 2,
          groundwater: 2,
          accidentHistory: 1
        },
        description: '수곡동 지역 싱크홀 위험도 평가 결과',
        cctv: {
          id: 'cctv010',
          name: '수곡동 지역감시 CCTV',
          streamUrl: 'http://210.99.70.120:1935/live/cctv010.stream/playlist.m3u8',
          status: '정상',
          installDate: '2023-02-28'
        }
      },
      {
        id: 'sinkhole_011',
        name: '서원구 성화동 위험지역',
        latitude: 36.644144,
        longitude: 127.436814,
        safetyGrade: 1,
        grades: {
          overall: 1,
          grade1: 1,
          grade2: 1, 
          grade3: 2,
          grade4: 1,
          grade5: 1,
          ground: 1,
          groundwater: 1,
          accidentHistory: 1
        },
        description: '성화동 지역 안전 지역',
        cctv: {
          id: 'cctv011',
          name: '성화동 안전관리 CCTV',
          streamUrl: 'http://210.99.70.120:1935/live/cctv011.stream/playlist.m3u8',
          status: '정상',
          installDate: '2023-07-15'
        }
      },
      {
        id: 'sinkhole_012',
        name: '서원구 사창동 위험지역',
        latitude: 36.641936,
        longitude: 127.436919,
        safetyGrade: 3,
        grades: {
          overall: 3,
          grade1: 2,
          grade2: 3, 
          grade3: 3,
          grade4: 4,
          grade5: 2,
          ground: 3,
          groundwater: 2,
          accidentHistory: 2
        },
        description: '사창동 지역 싱크홀 위험도 평가 결과',
        cctv: {
          id: 'cctv012',
          name: '사창동 도시감시 CCTV',
          streamUrl: 'http://210.99.70.120:1935/live/cctv012.stream/playlist.m3u8',
          status: '정상',
          installDate: '2023-05-20'
        }
      },
      {
        id: 'sinkhole_013',
        name: '서원구 남이면 위험지역',
        latitude: 36.638629,
        longitude: 127.440919,
        safetyGrade: 4,
        grades: {
          overall: 4,
          grade1: 3,
          grade2: 4, 
          grade3: 5,
          grade4: 3,
          grade5: 4,
          ground: 4,
          groundwater: 3,
          accidentHistory: 2
        },
        description: '남이면 지역 고위험 싱크홀 지역',
        cctv: {
          id: 'cctv013',
          name: '남이면 농촌감시 CCTV',
          streamUrl: 'http://210.99.70.120:1935/live/cctv013.stream/playlist.m3u8',
          status: '정상',
          installDate: '2023-03-08'
        }
      },
      {
        id: 'sinkhole_014',
        name: '서원구 현도면 위험지역',
        latitude: 36.634474,
        longitude: 127.453078,
        safetyGrade: 2,
        grades: {
          overall: 2,
          grade1: 2,
          grade2: 2, 
          grade3: 1,
          grade4: 3,
          grade5: 2,
          ground: 2,
          groundwater: 1,
          accidentHistory: 1
        },
        description: '현도면 지역 싱크홀 위험도 평가 결과',
        cctv: {
          id: 'cctv014',
          name: '현도면 농로감시 CCTV',
          streamUrl: 'http://210.99.70.120:1935/live/cctv014.stream/playlist.m3u8',
          status: '정상',
          installDate: '2023-06-22'
        }
      },
      {
        id: 'sinkhole_015',
        name: '서원구 남일면 위험지역',
        latitude: 36.634067,
        longitude: 127.446976,
        safetyGrade: 3,
        grades: {
          overall: 3,
          grade1: 2,
          grade2: 3, 
          grade3: 3,
          grade4: 4,
          grade5: 2,
          ground: 3,
          groundwater: 2,
          accidentHistory: 1
        },
        description: '남일면 지역 싱크홀 위험도 평가 결과',
        cctv: {
          id: 'cctv015',
          name: '남일면 지역감시 CCTV',
          streamUrl: 'http://210.99.70.120:1935/live/cctv015.stream/playlist.m3u8',
          status: '정상',
          installDate: '2023-04-18'
        }
      }
    ];

    // 기존 POI 제거
    this.viewer.entities.removeAll();

    // 새로운 POI 추가
    this.sinkholePoiData.forEach(poi => {
      const entity = this.viewer.entities.add({
        position: Cesium.Cartesian3.fromDegrees(poi.longitude, poi.latitude),
        billboard: {
          image: this.createSinkholeIcon(poi.safetyGrade),
          width: 40,
          height: 40,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          scaleByDistance: new Cesium.NearFarScalar(1000, 1.0, 10000, 0.5)
        },
        label: {
          text: poi.name,
          font: '12pt sans-serif',
          pixelOffset: new Cesium.Cartesian2(0, -50),
          fillColor: Cesium.Color.WHITE,
          outlineColor: Cesium.Color.BLACK,
          outlineWidth: 2,
          style: Cesium.LabelStyle.FILL_AND_OUTLINE,
          scaleByDistance: new Cesium.NearFarScalar(1000, 1.0, 10000, 0.5)
        },
        sinkholeData: poi
      });
    });

    // 모든 POI를 포함하는 영역으로 카메라 이동
    const minLon = Math.min(...this.sinkholePoiData.map(poi => poi.longitude));
    const maxLon = Math.max(...this.sinkholePoiData.map(poi => poi.longitude));
    const minLat = Math.min(...this.sinkholePoiData.map(poi => poi.latitude));
    const maxLat = Math.max(...this.sinkholePoiData.map(poi => poi.latitude));
    
    // 경계 사각형 생성 (약간의 여백 추가)
    const padding = 0.005;
    const rectangle = Cesium.Rectangle.fromDegrees(
      minLon - padding,
      minLat - padding,
      maxLon + padding,
      maxLat + padding
    );
    
    this.viewer.camera.flyTo({
      destination: rectangle,
      duration: 2.0
    });

    // 클릭 이벤트 핸들러 설정
    this.setupClickHandler();
  }

  createSinkholeIcon(grade: number): string {
    const canvas = document.createElement('canvas');
    canvas.width = 40;
    canvas.height = 40;
    const ctx = canvas.getContext('2d')!;

    // 등급별 색상 설정
    const colors = {
      1: '#28a745', // 녹색 (안전)
      2: '#ffc107', // 노란색 (주의)
      3: '#fd7e14', // 주황색 (경고)
      4: '#dc3545', // 빨간색 (위험)
      5: '#6f42c1'  // 보라색 (매우위험)
    };

    const color = colors[grade as keyof typeof colors] || '#6c757d';

    // 원형 배경
    ctx.beginPath();
    ctx.arc(20, 20, 18, 0, 2 * Math.PI);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.stroke();

    // 등급 텍스트
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(grade.toString(), 20, 20);

    return canvas.toDataURL();
  }

  setupClickHandler(): void {
    if (!this.viewer) return;

    // 좌클릭 이벤트 (POI 클릭)
    this.viewer.cesiumWidget.canvas.addEventListener('click', (event: any) => {
      const pickedObject = this.viewer.scene.pick(event);
      
      if (pickedObject && pickedObject.id && pickedObject.id.sinkholeData) {
        this.selectedSinkholeData = pickedObject.id.sinkholeData;
        this.showSafetyGradePopup();
      }
    });

    // 우클릭 이벤트 (좌표 출력)
    this.viewer.cesiumWidget.canvas.addEventListener('contextmenu', (event: any) => {
      event.preventDefault(); // 기본 컨텍스트 메뉴 방지
      
      const pick = this.viewer.camera.getPickRay(new Cesium.Cartesian2(event.clientX, event.clientY));
      const cartesian = this.viewer.scene.globe.pick(pick, this.viewer.scene);
      
      if (cartesian) {
        const cartographic = Cesium.Cartographic.fromCartesian(cartesian);
        const longitude = Cesium.Math.toDegrees(cartographic.longitude);
        const latitude = Cesium.Math.toDegrees(cartographic.latitude);
        
        console.log('🗺️ 우클릭 좌표:', {
          latitude: parseFloat(latitude.toFixed(6)),
          longitude: parseFloat(longitude.toFixed(6))
        });
        console.log(`latitude: ${latitude.toFixed(6)}, longitude: ${longitude.toFixed(6)}`);
      }
    });
  }

  showSafetyGradePopup(): void {
    this.isSafetyGradePopupVisible = true;
  }

  closeSafetyGradePopup(): void {
    this.isSafetyGradePopupVisible = false;
  }

  getGradeColor(grade: number): string {
    const colors = {
      1: '#28a745',
      2: '#ffc107', 
      3: '#fd7e14',
      4: '#dc3545',
      5: '#6f42c1'
    };
    return colors[grade as keyof typeof colors] || '#6c757d';
  }

  getGradeText(grade: number): string {
    const texts = {
      1: '매우 안전',
      2: '안전',
      3: '보통',
      4: '위험',
      5: '매우 위험'
    };
    return texts[grade as keyof typeof texts] || '알 수 없음';
  }

  toggleCCTVPlayer(): void {
    this.showCCTVPlayer = !this.showCCTVPlayer;
    console.log('📹 CCTV 플레이어 토글:', this.showCCTVPlayer ? '표시' : '숨김');
  }

  copyStreamUrl(streamUrl: string): void {
    navigator.clipboard.writeText(streamUrl).then(() => {
      console.log('📋 스트림 URL 복사 완료:', streamUrl);
      alert('스트림 URL이 클립보드에 복사되었습니다.');
    }).catch(err => {
      console.error('URL 복사 실패:', err);
      // 폴백: 프롬프트로 URL 표시
      prompt('다음 URL을 복사하세요:', streamUrl);
    });
  }

  openCCTVStream(streamUrl: string): void {
    // 새 창에서 CCTV 스트림 열기
    window.open(streamUrl, '_blank', 'width=800,height=600,scrollbars=yes,resizable=yes');
    
    // 콘솔에도 URL 출력
    console.log('📹 CCTV 스트림 URL:', streamUrl);
  }
}
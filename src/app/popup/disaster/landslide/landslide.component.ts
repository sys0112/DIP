import { Component, OnInit, Input } from '@angular/core';
import { GlobalEvtService } from '../../../global-evt.service';

declare const Cesium: any;

@Component({
  selector: 'app-landslide',
  templateUrl: './landslide.component.html',
  styleUrls: ['./landslide.component.css']
})
export class LandslideComponent implements OnInit {
  @Input() viewer: any;
  
  isPopupVisible = false;
  selectedLocation = '';
  slopeSensorData: any[] = [];
  drainageBasinData: any[] = [];
  riskAssessmentData: any[] = [];
  correlationData: any[] = [];
  
  constructor(private globalEvtService: GlobalEvtService) { }

  ngOnInit(): void {
    this.globalEvtService.landslidePopupEvt.subscribe(() => {
      this.showLandslidePopup();
    });
  }

  showLandslidePopup(): void {
    this.isPopupVisible = true;
    this.loadLandslideData();
    this.setupClickHandler();
  }

  closeModal(event: any): void {
    if (event.target.classList.contains('modal')) {
      this.isPopupVisible = false;
    }
  }

  private loadLandslideData(): void {
    // Load slope sensor data (from 이도 provider) - Real displacement measurement data
    this.slopeSensorData = [
      { 
        sensor_id: '380000001-1', 
        location: '단양군 매포읍', 
        pitch_displacement: '-0.07°', 
        roll_displacement: '0.07°',
        angle: '15.3°', 
        change: '+0.02°', 
        status: '주의', 
        last_update: '2025-06-01 00:31:52',
        disaster_zone_id: '380000001' 
      },
      { 
        sensor_id: '380000001-2', 
        location: '단양군 매포읍', 
        pitch_displacement: '-0.06°', 
        roll_displacement: '0.08°',
        angle: '14.8°', 
        change: '+0.01°', 
        status: '정상', 
        last_update: '2025-06-01 00:31:52',
        disaster_zone_id: '380000001' 
      },
      { 
        sensor_id: '380000001-3', 
        location: '단양군 매포읍', 
        pitch_displacement: '-0.08°', 
        roll_displacement: '0.09°',
        angle: '16.1°', 
        change: '+0.03°', 
        status: '주의', 
        last_update: '2025-06-01 00:31:52',
        disaster_zone_id: '380000001' 
      },
      { 
        sensor_id: '380000001-4', 
        location: '단양군 매포읍', 
        pitch_displacement: '-0.05°', 
        roll_displacement: '0.06°',
        angle: '13.9°', 
        change: '-0.01°', 
        status: '정상', 
        last_update: '2025-06-01 00:31:52',
        disaster_zone_id: '380000001' 
      },
      { 
        sensor_id: '380000001-5', 
        location: '단양군 매포읍', 
        pitch_displacement: '-0.09°', 
        roll_displacement: '0.10°',
        angle: '17.2°', 
        change: '+0.04°', 
        status: '경고', 
        last_update: '2025-06-01 00:31:52',
        disaster_zone_id: '380000001' 
      },
      { 
        sensor_id: '380000001-6', 
        location: '단양군 매포읍', 
        pitch_displacement: '-0.06°', 
        roll_displacement: '0.07°',
        angle: '14.5°', 
        change: '0.00°', 
        status: '정상', 
        last_update: '2025-06-01 00:31:52',
        disaster_zone_id: '380000001' 
      }
    ];

    // Load drainage basin monitoring data
    this.drainageBasinData = [
      { basin: '남한강 상류', flow_rate: '145.2 m3/s', soil_moisture: '68%', precipitation: '15.3mm', risk_level: '보통' },
      { basin: '금강 상류', flow_rate: '89.7 m3/s', soil_moisture: '72%', precipitation: '22.1mm', risk_level: '높음' },
      { basin: '낙동강 지류', flow_rate: '67.4 m3/s', soil_moisture: '61%', precipitation: '8.9mm', risk_level: '낮음' }
    ];

    // Load landslide risk assessment
    this.riskAssessmentData = [
      { area: '단양군 산악지역', risk_score: 85, prediction: '산사태 가능성 높음', factors: ['급경사', '높은 강우량', '토양수분 증가'] },
      { area: '제천시 월악산 일대', risk_score: 45, prediction: '산사태 가능성 보통', factors: ['중간경사', '보통 강우량'] },
      { area: '영동군 민주지산', risk_score: 72, prediction: '산사태 가능성 높음', factors: ['급경사', '토양 불안정'] }
    ];

    // Load correlation analysis data
    this.correlationData = [
      { parameter: '경사각 vs 유량', correlation: '0.67', significance: '높음', trend: '양의상관' },
      { parameter: '토양수분 vs 센서변화', correlation: '0.83', significance: '매우높음', trend: '강한양의상관' },
      { parameter: '강우량 vs 위험도', correlation: '0.74', significance: '높음', trend: '양의상관' }
    ];
  }

  onLocationChange(): void {
    this.loadLandslideData();
  }

  getRiskColor(score: number): string {
    if (score >= 70) return 'high-risk';
    if (score >= 40) return 'medium-risk';
    return 'low-risk';
  }

  getStatusColor(status: string): string {
    switch(status) {
      case '경고': return 'status-danger';
      case '주의': return 'status-warning';
      case '정상': return 'status-normal';
      default: return '';
    }
  }

  setupClickHandler(): void {
    if (!this.viewer) return;

    // 우클릭 이벤트 (좌표 출력)
    this.viewer.cesiumWidget.canvas.addEventListener('contextmenu', (event: any) => {
      event.preventDefault(); // 기본 컨텍스트 메뉴 방지
      
      const pick = this.viewer.camera.getPickRay(new Cesium.Cartesian2(event.clientX, event.clientY));
      const cartesian = this.viewer.scene.globe.pick(pick, this.viewer.scene);
      
      if (cartesian) {
        const cartographic = Cesium.Cartographic.fromCartesian(cartesian);
        const longitude = Cesium.Math.toDegrees(cartographic.longitude);
        const latitude = Cesium.Math.toDegrees(cartographic.latitude);
        
        console.log('🏔️ 산사태 지도 - 우클릭 좌표:', {
          latitude: parseFloat(latitude.toFixed(6)),
          longitude: parseFloat(longitude.toFixed(6))
        });
        console.log(`latitude: ${latitude.toFixed(6)}, longitude: ${longitude.toFixed(6)}`);
      }
    });
  }
}
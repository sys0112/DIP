import { Component, OnInit, OnDestroy, Input } from '@angular/core';
import { GlobalEvtService } from '../../../global-evt.service';

declare const Cesium: any;

@Component({
  selector: 'app-landslide',
  templateUrl: './landslide.component.html',
  styleUrls: ['./landslide.component.css']
})
export class LandslideComponent implements OnInit, OnDestroy {
  @Input() viewer: any;
  
  isPopupVisible = false;
  selectedLocation = '';
  slopeSensorData: any[] = [];
  drainageBasinData: any[] = [];
  riskAssessmentData: any[] = [];
  correlationData: any[] = [];
  displacementData: any[] = [];
  realtimeUpdateInterval: any;
  Math = Math;
  
  landslidePoiData: any[] = [];
  selectedLandslideData: any = null;
  showDetailModal: boolean = false;
  
  selectedRegion: string = '';
  selectedRegionPOIs: any[] = [];
  showRegionDetailModal: boolean = false;
  
  constructor(private globalEvtService: GlobalEvtService) { }

  ngOnInit(): void {
    this.globalEvtService.landslidePopupEvt.subscribe(() => {
      this.showLandslidePopup();
    });
    
    this.globalEvtService.landslideRegionFocusEvt.subscribe((regionName: string) => {
      this.focusOnSpecificRegion(regionName);
    });
  }

  showLandslidePopup(): void {
    this.isPopupVisible = true;
    this.loadLandslideData();
    this.displayLandslidePOIs();
    this.setupClickHandler();
  }

  closeModal(event: any): void {
    if (event.target.classList.contains('modal')) {
      this.isPopupVisible = false;
    }
  }

  private loadLandslideData(): void {
    this.loadDisplacementData();
    
    // Load slope sensor data (from 이도 provider) - Real displacement measurement data
    this.slopeSensorData = [
      { 
        sensor_id: '380000001-1', 
        sensor_type: 'T200',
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
        sensor_type: 'T200',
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
        sensor_type: 'T200',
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
        sensor_type: 'T200',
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
        sensor_id: '380000002-1', 
        sensor_type: 'T300',
        location: '단양군 매포읍', 
        pitch_displacement: '-0.09°', 
        roll_displacement: '0.12°',
        angle: '18.5°', 
        change: '+0.05°', 
        status: '경고', 
        last_update: '2025-06-01 00:31:52',
        disaster_zone_id: '380000002' 
      },
      { 
        sensor_id: '380000002-2', 
        sensor_type: 'T200',
        location: '단양군 매포읍', 
        pitch_displacement: '-0.11°', 
        roll_displacement: '0.14°',
        angle: '19.8°', 
        change: '+0.06°', 
        status: '위험', 
        last_update: '2025-06-01 00:31:52',
        disaster_zone_id: '380000002' 
      },
      { 
        sensor_id: '380000003-1', 
        sensor_type: 'T300',
        location: '단양군 매포읍', 
        pitch_displacement: '-0.03°', 
        roll_displacement: '0.05°',
        angle: '11.2°', 
        change: '-0.01°', 
        status: '정상', 
        last_update: '2025-06-01 00:31:52',
        disaster_zone_id: '380000003' 
      },
      { 
        sensor_id: '380000003-2', 
        sensor_type: 'T200',
        location: '단양군 매포읍', 
        pitch_displacement: '-0.02°', 
        roll_displacement: '0.04°',
        angle: '10.5°', 
        change: '0.00°', 
        status: '정상', 
        last_update: '2025-06-01 00:31:52',
        disaster_zone_id: '380000003' 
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
    
    this.startRealtimeUpdate();
  }

  displayLandslidePOIs(): void {
    if (!this.viewer) return;

    // 산사태 위험지역 POI 데이터 (사용자 제공 좌표 기반)
    this.landslidePoiData = [
      // 산간계곡 지역 (4개 지점)
      {
        id: 'mountain_valley_001',
        name: '산간계곡-1',
        latitude: 36.794122,
        longitude: 127.72639,
        riskLevel: 2,
        region: '산간계곡',
        location: '충북 단양군 매포읍',
        disasterZoneId: '380000001',
        sensorId: 1,
        riskFactors: ['중간경사', '보통 강우량', '산간지역 특성'],
        lastUpdate: '2025-06-01 00:31:52',
        sensorData: {
          pitch: -0.05,
          roll: 0.07,
          status: '정상',
          sensorType: 'T200',
          vibration: 0.12,
          groundwaterLevel: 2.3
        }
      },
      {
        id: 'mountain_valley_002',
        name: '산간계곡-2',
        latitude: 36.794532,
        longitude: 127.726743,
        riskLevel: 3,
        region: '산간계곡',
        location: '충북 단양군 매포읍',
        disasterZoneId: '380000001',
        sensorId: 1,
        riskFactors: ['급경사', '높은 강우량', '계곡 지형'],
        lastUpdate: '2025-06-01 00:31:52',
        sensorData: {
          pitch: -0.05,
          roll: 0.07,
          status: '주의',
          sensorType: 'T300',
          medicalInfo: '이상감지',
          weatherData: '강우량 높음'
        }
      },
      {
        id: 'mountain_valley_003',
        name: '산간계곡-3',
        latitude: 36.794226,
        longitude: 127.726654,
        riskLevel: 2,
        region: '산간계곡',
        location: '충북 단양군 매포읍',
        disasterZoneId: '380000001',
        sensorId: 1,
        riskFactors: ['중간경사', '토양수분 증가'],
        lastUpdate: '2025-06-01 00:31:52',
        sensorData: {
          pitch: -0.05,
          roll: 0.07,
          status: '정상',
          sensorType: 'T200',
          vibration: 0.08,
          groundwaterLevel: 1.9
        }
      },
      {
        id: 'mountain_valley_004',
        name: '산간계곡-4',
        latitude: 36.795462,
        longitude: 127.726682,
        riskLevel: 3,
        region: '산간계곡',
        location: '충북 단양군 매포읍',
        disasterZoneId: '380000001',
        sensorId: 1,
        riskFactors: ['급경사', '높은 강우량', '지질 불안정'],
        lastUpdate: '2025-06-01 00:31:52',
        sensorData: {
          pitch: -0.06,
          roll: 0.08,
          status: '주의',
          sensorType: 'T300',
          medicalInfo: '주의상태 감지',
          weatherData: '강우량 증가'
        }
      },
      
      // 사면재해 지역 (3개 지점)
      {
        id: 'slope_disaster_001',
        name: '사면재해-1',
        latitude: 36.790817,
        longitude: 127.724767,
        riskLevel: 4,
        region: '사면재해',
        location: '충북 단양군 매포읍',
        disasterZoneId: '380000002',
        sensorId: 2,
        riskFactors: ['급경사', '토양 불안정', '고위험 사면'],
        lastUpdate: '2025-06-01 00:31:52',
        sensorData: {
          pitch: -0.08,
          roll: 0.11,
          status: '경고',
          sensorType: 'T200',
          vibration: 0.25,
          groundwaterLevel: 3.2
        }
      },
      {
        id: 'slope_disaster_002',
        name: '사면재해-2',
        latitude: 36.791103,
        longitude: 127.725645,
        riskLevel: 4,
        region: '사면재해',
        location: '충북 단양군 매포읍',
        disasterZoneId: '380000002',
        sensorId: 2,
        riskFactors: ['극급경사', '지질학적 취약성', '사면 불안정'],
        lastUpdate: '2025-06-01 00:31:52',
        sensorData: {
          pitch: -0.09,
          roll: 0.12,
          status: '경고',
          sensorType: 'T300',
          medicalInfo: '경고단계 도달',
          weatherData: '토양수분 과포화'
        }
      },
      {
        id: 'slope_disaster_003',
        name: '사면재해-3',
        latitude: 36.791498,
        longitude: 127.726608,
        riskLevel: 5,
        region: '사면재해',
        location: '충북 단양군 매포읍',
        disasterZoneId: '380000002',
        sensorId: 2,
        riskFactors: ['극급경사', '지질 불안정', '사면 중력 연화', '위험 계수 초과'],
        lastUpdate: '2025-06-01 00:31:52',
        sensorData: {
          pitch: -0.11,
          roll: 0.14,
          status: '위험',
          sensorType: 'T200',
          vibration: 0.42,
          groundwaterLevel: 4.1
        }
      },
      
      // 신에너지성장 지역 (3개 지점)
      {
        id: 'new_energy_001',
        name: '신에너지성장-1',
        latitude: 36.812105,
        longitude: 127.710496,
        riskLevel: 2,
        region: '신에너지성장',
        location: '충북 단양군 매포읍',
        disasterZoneId: '380000003',
        sensorId: 3,
        riskFactors: ['중간경사', '보통 강우량', '안정적 지반'],
        lastUpdate: '2025-06-01 00:31:52',
        sensorData: {
          pitch: -0.04,
          roll: 0.06,
          status: '정상',
          sensorType: 'T300',
          medicalInfo: '정상상태',
          weatherData: '안정적 기상조건'
        }
      },
      {
        id: 'new_energy_002',
        name: '신에너지성장-2',
        latitude: 36.812582,
        longitude: 127.710621,
        riskLevel: 2,
        region: '신에너지성장',
        location: '충북 단양군 매포읍',
        disasterZoneId: '380000003',
        sensorId: 3,
        riskFactors: ['완건경사', '낮은 강우량', '안정적 지반'],
        lastUpdate: '2025-06-01 00:31:52',
        sensorData: {
          pitch: -0.03,
          roll: 0.05,
          status: '정상',
          sensorType: 'T200',
          vibration: 0.05,
          groundwaterLevel: 1.2
        }
      },
      {
        id: 'new_energy_003',
        name: '신에너지성장-3',
        latitude: 36.813164,
        longitude: 127.710783,
        riskLevel: 1,
        region: '신에너지성장',
        location: '충북 단양군 매포읍',
        disasterZoneId: '380000003',
        sensorId: 3,
        riskFactors: ['완건경사', '낮은 강우량'],
        lastUpdate: '2025-06-01 00:31:52',
        sensorData: {
          pitch: -0.02,
          roll: 0.04,
          status: '정상',
          sensorType: 'T300',
          medicalInfo: '양호상태',
          weatherData: '양호한 기상조건'
        }
      }
    ];

    // 기존 POI 제거
    this.viewer.entities.removeAll();

    // 새로운 POI 추가 (지형에 고정)
    console.log('🏗️ POI 생성 시작, 총 POI 개수:', this.landslidePoiData.length);
    
    this.landslidePoiData.forEach((poi, index) => {
      console.log(`📍 POI ${index + 1} 생성:`, poi.name, poi);
      
      const entity = this.viewer.entities.add({
        position: Cesium.Cartesian3.fromDegrees(poi.longitude, poi.latitude),
        billboard: {
          image: this.createLandslideIcon(poi.riskLevel),
          width: 45,
          height: 45,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          scaleByDistance: new Cesium.NearFarScalar(1000, 1.0, 15000, 0.5),
          heightReference: Cesium.HeightReference.CLAMP_TO_GROUND
        },
        label: {
          text: poi.name,
          font: '14pt sans-serif',
          pixelOffset: new Cesium.Cartesian2(0, -55),
          fillColor: Cesium.Color.WHITE,
          outlineColor: Cesium.Color.BLACK,
          outlineWidth: 3,
          style: Cesium.LabelStyle.FILL_AND_OUTLINE,
          scaleByDistance: new Cesium.NearFarScalar(1000, 1.0, 15000, 0.5),
          heightReference: Cesium.HeightReference.CLAMP_TO_GROUND
        },
        landslideData: poi
      });
      
      console.log('✅ Entity 생성 완료:', entity.id);
    });
    
    console.log('🎯 총 생성된 Entity 개수:', this.viewer.entities.values.length);

    // 모든 POI를 포함하는 영역으로 카메라 이동
    const minLon = Math.min(...this.landslidePoiData.map(poi => poi.longitude));
    const maxLon = Math.max(...this.landslidePoiData.map(poi => poi.longitude));
    const minLat = Math.min(...this.landslidePoiData.map(poi => poi.latitude));
    const maxLat = Math.max(...this.landslidePoiData.map(poi => poi.latitude));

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
      duration: 2.5
    });
  }

  createLandslideIcon(riskLevel: number): string {
    const canvas = document.createElement('canvas');
    canvas.width = 45;
    canvas.height = 45;
    const ctx = canvas.getContext('2d')!;

    // 위험도별 색상 설정
    const colors: { [key: number]: string } = {
      1: '#28a745', // 낮음 (녹색)
      2: '#17a2b8', // 보통 (파란색) 
      3: '#ffc107', // 주의 (노란색)
      4: '#fd7e14', // 높음 (주황색)
      5: '#dc3545'  // 매우높음 (빨간색)
    };

    const color = colors[riskLevel] || '#6c757d';

    // 배경 원 그리기
    ctx.beginPath();
    ctx.arc(22.5, 22.5, 20, 0, 2 * Math.PI);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.stroke();

    // 산 아이콘 그리기
    ctx.beginPath();
    ctx.moveTo(10, 30);
    ctx.lineTo(22.5, 12);
    ctx.lineTo(35, 30);
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#333333';
    ctx.lineWidth = 1;
    ctx.stroke();

    // 위험도 숫자 표시
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(riskLevel.toString(), 22.5, 39);

    return canvas.toDataURL();
  }

  loadDisplacementData(): void {
    // 변위계 계측자료 데이터 (산간계곡, 사면재해, 신에너지성장)
    this.displacementData = [
      // 산간계곡 지역 데이터 (사용자 제공 데이터 기반)
      { disaster_zone_id: '380000001', sensor_id: 1, date: '6/1/25', time: '0:00:02', pitch: -0.05, roll: 0.07, location: '산간계곡' },
      { disaster_zone_id: '380000001', sensor_id: 1, date: '6/1/25', time: '0:01:02', pitch: -0.05, roll: 0.07, location: '산간계곡' },
      { disaster_zone_id: '380000001', sensor_id: 1, date: '6/1/25', time: '0:02:01', pitch: -0.05, roll: 0.07, location: '산간계곡' },
      { disaster_zone_id: '380000001', sensor_id: 1, date: '6/1/25', time: '0:03:02', pitch: -0.05, roll: 0.07, location: '산간계곡' },
      { disaster_zone_id: '380000001', sensor_id: 1, date: '6/1/25', time: '0:05:00', pitch: -0.05, roll: 0.07, location: '산간계곡' },
      { disaster_zone_id: '380000001', sensor_id: 1, date: '6/1/25', time: '0:06:00', pitch: -0.05, roll: 0.08, location: '산간계곡' },
      { disaster_zone_id: '380000001', sensor_id: 1, date: '6/1/25', time: '0:07:00', pitch: -0.05, roll: 0.08, location: '산간계곡' },
      { disaster_zone_id: '380000001', sensor_id: 1, date: '6/1/25', time: '0:08:00', pitch: -0.05, roll: 0.07, location: '산간계곡' },
      { disaster_zone_id: '380000001', sensor_id: 1, date: '6/1/25', time: '0:09:00', pitch: -0.05, roll: 0.07, location: '산간계곡' },
      { disaster_zone_id: '380000001', sensor_id: 1, date: '6/1/25', time: '0:11:00', pitch: -0.06, roll: 0.07, location: '산간계곡' },
      { disaster_zone_id: '380000001', sensor_id: 1, date: '6/1/25', time: '0:11:00', pitch: -0.06, roll: 0.07, location: '산간계곡' },
      
      // 사면재해 지역 데이터 (위험도 높음)
      { disaster_zone_id: '380000002', sensor_id: 2, date: '6/1/25', time: '0:00:02', pitch: -0.06, roll: 0.09, location: '사면재해' },
      { disaster_zone_id: '380000002', sensor_id: 2, date: '6/1/25', time: '0:01:02', pitch: -0.07, roll: 0.10, location: '사면재해' },
      { disaster_zone_id: '380000002', sensor_id: 2, date: '6/1/25', time: '0:02:01', pitch: -0.08, roll: 0.11, location: '사면재해' },
      { disaster_zone_id: '380000002', sensor_id: 2, date: '6/1/25', time: '0:03:02', pitch: -0.09, roll: 0.12, location: '사면재해' },
      { disaster_zone_id: '380000002', sensor_id: 2, date: '6/1/25', time: '0:05:00', pitch: -0.10, roll: 0.13, location: '사면재해' },
      { disaster_zone_id: '380000002', sensor_id: 2, date: '6/1/25', time: '0:06:00', pitch: -0.11, roll: 0.14, location: '사면재해' },
      
      // 신에너지성장 지역 데이터 (안정적)
      { disaster_zone_id: '380000003', sensor_id: 3, date: '6/1/25', time: '0:00:02', pitch: -0.04, roll: 0.06, location: '신에너지성장' },
      { disaster_zone_id: '380000003', sensor_id: 3, date: '6/1/25', time: '0:01:02', pitch: -0.04, roll: 0.06, location: '신에너지성장' },
      { disaster_zone_id: '380000003', sensor_id: 3, date: '6/1/25', time: '0:02:01', pitch: -0.04, roll: 0.06, location: '신에너지성장' },
      { disaster_zone_id: '380000003', sensor_id: 3, date: '6/1/25', time: '0:03:02', pitch: -0.03, roll: 0.05, location: '신에너지성장' },
      { disaster_zone_id: '380000003', sensor_id: 3, date: '6/1/25', time: '0:05:00', pitch: -0.03, roll: 0.05, location: '신에너지성장' }
    ];
  }

  startRealtimeUpdate(): void {
    // 5초마다 실시간 데이터 업데이트 (데모용으로 빠르게)
    this.realtimeUpdateInterval = setInterval(() => {
      this.updateRealtimeData();
      this.updateSensorData();
    }, 5000); // 5초 간격
  }

  updateRealtimeData(): void {
    // 새로운 변위계 데이터 추가 (실시간 시뮬레이션)
    const currentTime = new Date();
    const timeString = `${currentTime.getHours()}:${currentTime.getMinutes().toString().padStart(2, '0')}:${currentTime.getSeconds().toString().padStart(2, '0')}`;
    const dateString = `${currentTime.getMonth() + 1}/${currentTime.getDate()}/${currentTime.getFullYear().toString().slice(-2)}`;

    // 각 지역별 새로운 데이터 생성 (이상탐지 시스템 포함)
    const newData = [
      {
        disaster_zone_id: '380000001',
        sensor_id: 1,
        date: dateString,
        time: timeString,
        pitch: this.generateRealisticSensorData(-0.05, 0.01), // 산간계곡: 비교적 안정
        roll: this.generateRealisticSensorData(0.07, 0.015),
        location: '산간계곡'
      },
      {
        disaster_zone_id: '380000002',
        sensor_id: 2,
        date: dateString,
        time: timeString,
        pitch: this.generateAnomalousSensorData(-0.08, 0.03), // 사면재해: 이상치 높음
        roll: this.generateAnomalousSensorData(0.11, 0.04),
        location: '사면재해'
      },
      {
        disaster_zone_id: '380000003',
        sensor_id: 3,
        date: dateString,
        time: timeString,
        pitch: this.generateRealisticSensorData(-0.03, 0.005), // 신에너지성장: 매우 안정
        roll: this.generateRealisticSensorData(0.05, 0.008),
        location: '신에너지성장'
      }
    ];

    // 기존 데이터에 새 데이터 추가 (최근 100개 데이터만 유지)
    this.displacementData = [...this.displacementData, ...newData].slice(-100);
    
    console.log('🔄 실시간 변위계 데이터 업데이트:', newData);
  }

  getLatestDisplacementData(sensorId: number): any {
    const sensorData = this.displacementData.filter(data => data.sensor_id === sensorId);
    return sensorData.length > 0 ? sensorData[sensorData.length - 1] : null;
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

    // 좌클릭 이벤트 (POI 클릭)
    this.viewer.cesiumWidget.canvas.addEventListener('click', (event: any) => {
      const pickedObject = this.viewer.scene.pick(new Cesium.Cartesian2(event.clientX, event.clientY));
      
      console.log('🖱️ 클릭 이벤트 발생:', pickedObject);
      
      if (pickedObject && pickedObject.id) {
        console.log('📍 선택된 객체:', pickedObject.id);
        
        if (pickedObject.id.landslideData) {
          console.log('🏔️ 산사태 POI 클릭됨:', pickedObject.id.landslideData);
          
          this.selectedLandslideData = pickedObject.id.landslideData;
          this.showDetailModal = true;
          
          console.log('📝 모달 상태:', {
            selectedData: this.selectedLandslideData,
            showModal: this.showDetailModal
          });
          
          // 선택된 POI로 카메라 이동
          const position = Cesium.Cartesian3.fromDegrees(
            this.selectedLandslideData.longitude,
            this.selectedLandslideData.latitude,
            2000 // 높이
          );
          
          this.viewer.camera.flyTo({
            destination: position,
            duration: 1.5
          });
        } else {
          console.log('⚠️ landslideData가 없는 객체입니다');
        }
      } else {
        console.log('❌ 선택된 객체가 없습니다');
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
        
        console.log('🏔️ 산사태 지도 - 우클릭 좌표:', {
          latitude: parseFloat(latitude.toFixed(6)),
          longitude: parseFloat(longitude.toFixed(6))
        });
        console.log(`latitude: ${latitude.toFixed(6)}, longitude: ${longitude.toFixed(6)}`);
      }
    });
  }

  closeDetailModal(): void {
    this.showDetailModal = false;
    this.selectedLandslideData = null;
  }

  getRiskLevelText(level: number): string {
    const levels: { [key: number]: string } = {
      1: '낮음',
      2: '보통', 
      3: '주의',
      4: '높음',
      5: '매우높음'
    };
    return levels[level] || '알수없음';
  }

  getRiskLevelColor(level: number): string {
    const colors: { [key: number]: string } = {
      1: 'low-risk',
      2: 'low-risk',
      3: 'medium-risk', 
      4: 'high-risk',
      5: 'high-risk'
    };
    return colors[level] || '';
  }

  generateRealisticSensorData(baseValue: number, variance: number): number {
    return baseValue + (Math.random() - 0.5) * 2 * variance;
  }

  generateAnomalousSensorData(baseValue: number, variance: number): number {
    // 20% 확률로 이상치 발생
    if (Math.random() < 0.2) {
      return baseValue + (Math.random() > 0.5 ? 1 : -1) * (variance * 2 + Math.random() * 0.05);
    }
    return baseValue + (Math.random() - 0.5) * 2 * variance;
  }

  updateSensorData(): void {
    // 경사면 센서 데이터 실시간 업데이트
    this.slopeSensorData = this.slopeSensorData.map(sensor => {
      const currentTime = new Date();
      const timeString = `${currentTime.getFullYear()}-${(currentTime.getMonth() + 1).toString().padStart(2, '0')}-${currentTime.getDate().toString().padStart(2, '0')} ${currentTime.getHours().toString().padStart(2, '0')}:${currentTime.getMinutes().toString().padStart(2, '0')}:${currentTime.getSeconds().toString().padStart(2, '0')}`;
      
      // 기존 값을 기준으로 변화량 생성
      const basePitch = parseFloat(sensor.pitch_displacement.replace('°', ''));
      const baseRoll = parseFloat(sensor.roll_displacement.replace('°', ''));
      const baseAngle = parseFloat(sensor.angle.replace('°', ''));
      
      // 센서별 변화량 생성 (타입에 따라 다르게)
      let newPitch, newRoll, newAngle, change, status;
      
      if (sensor.sensor_type === 'T200') {
        // T200은 더 안정적
        newPitch = this.generateRealisticSensorData(basePitch, 0.01);
        newRoll = this.generateRealisticSensorData(baseRoll, 0.01);
        newAngle = this.generateRealisticSensorData(baseAngle, 0.3);
      } else {
        // T300은 더 민감
        newPitch = this.generateAnomalousSensorData(basePitch, 0.02);
        newRoll = this.generateAnomalousSensorData(baseRoll, 0.02);
        newAngle = this.generateAnomalousSensorData(baseAngle, 0.5);
      }
      
      // 변화량 계산
      const pitchChange = newPitch - basePitch;
      const rollChange = newRoll - baseRoll;
      const totalChange = Math.sqrt(pitchChange * pitchChange + rollChange * rollChange);
      
      if (totalChange > 0.02) {
        change = `+${totalChange.toFixed(2)}°`;
      } else if (totalChange < -0.02) {
        change = `${totalChange.toFixed(2)}°`;
      } else {
        change = `${(Math.random() > 0.5 ? '+' : '')}${totalChange.toFixed(2)}°`;
      }
      
      // 상태 결정
      if (Math.abs(newPitch) > 0.10 || Math.abs(newRoll) > 0.12) {
        status = '위험';
      } else if (Math.abs(newPitch) > 0.08 || Math.abs(newRoll) > 0.10) {
        status = '경고';
      } else if (Math.abs(newPitch) > 0.06 || Math.abs(newRoll) > 0.08) {
        status = '주의';
      } else {
        status = '정상';
      }
      
      return {
        ...sensor,
        pitch_displacement: `${newPitch.toFixed(2)}°`,
        roll_displacement: `${newRoll.toFixed(2)}°`,
        angle: `${newAngle.toFixed(1)}°`,
        change: change,
        status: status,
        last_update: timeString
      };
    });
    
    // POI 센서 데이터도 업데이트
    this.landslidePoiData = this.landslidePoiData.map(poi => {
      if (poi.sensorData) {
        const sensorData = { ...poi.sensorData };
        
        if (sensorData.sensorType === 'T200') {
          // T200 센서 데이터 업데이트
          sensorData.pitch = this.generateRealisticSensorData(sensorData.pitch, 0.01);
          sensorData.roll = this.generateRealisticSensorData(sensorData.roll, 0.01);
          sensorData.vibration = this.generateRealisticSensorData(sensorData.vibration, 0.05);
          sensorData.groundwaterLevel = this.generateRealisticSensorData(sensorData.groundwaterLevel, 0.1);
        } else {
          // T300 센서 데이터 업데이트
          sensorData.pitch = this.generateAnomalousSensorData(sensorData.pitch, 0.02);
          sensorData.roll = this.generateAnomalousSensorData(sensorData.roll, 0.02);
          
          // T300 의사정보와 기상데이터도 가끔 업데이트
          if (Math.random() < 0.3) {
            const medicalStates = ['정상상태', '주의상태 감지', '이상감지', '양호상태'];
            const weatherStates = ['안정적 기상조건', '강우량 증가', '강우량 높음', '양호한 기상조건', '토양수분 과포화'];
            sensorData.medicalInfo = medicalStates[Math.floor(Math.random() * medicalStates.length)];
            sensorData.weatherData = weatherStates[Math.floor(Math.random() * weatherStates.length)];
          }
        }
        
        // 상태 업데이트
        if (Math.abs(sensorData.pitch) > 0.10 || Math.abs(sensorData.roll) > 0.12) {
          sensorData.status = '위험';
        } else if (Math.abs(sensorData.pitch) > 0.08 || Math.abs(sensorData.roll) > 0.10) {
          sensorData.status = '경고';
        } else if (Math.abs(sensorData.pitch) > 0.06 || Math.abs(sensorData.roll) > 0.08) {
          sensorData.status = '주의';
        } else {
          sensorData.status = '정상';
        }
        
        return { ...poi, sensorData: sensorData };
      }
      return poi;
    });
    
    console.log('🔄 센서 데이터 실시간 업데이트 완료');
  }

  getFilteredDisplacementData(locationName: string): any[] {
    return this.displacementData
      .filter(data => data.location === locationName)
      .slice(-5);
  }

  isAnomalousReading(pitch: number, roll: number): boolean {
    return Math.abs(pitch) > 0.08 || Math.abs(roll) > 0.10;
  }

  getAnomalyLevel(pitch: number, roll: number): string {
    if (Math.abs(pitch) > 0.10 || Math.abs(roll) > 0.12) return '위험';
    if (Math.abs(pitch) > 0.08 || Math.abs(roll) > 0.10) return '주의';
    if (Math.abs(pitch) > 0.06 || Math.abs(roll) > 0.08) return '경계';
    return '정상';
  }

  getRegionDisplacementData(regionName: string): any[] {
    return this.displacementData.filter(data => data.location === regionName);
  }

  getRegionAnomalousData(regionName: string): any[] {
    return this.displacementData
      .filter(data => data.location === regionName && this.isAnomalousReading(data.pitch, data.roll))
      .slice(-10);
  }

  focusOnSpecificRegion(regionName: string): void {
    if (!this.viewer) {
      setTimeout(() => {
        this.focusOnSpecificRegion(regionName);
      }, 1000);
      return;
    }

    // 특정 지역 POI만 표시
    const regionPOIs = this.landslidePoiData.filter(poi => poi.region === regionName);
    
    if (regionPOIs.length === 0) return;

    // 기존 POI 제거
    this.viewer.entities.removeAll();

    // 해당 지역 POI만 추가 (지형에 고정)
    regionPOIs.forEach(poi => {
      const entity = this.viewer.entities.add({
        position: Cesium.Cartesian3.fromDegrees(poi.longitude, poi.latitude),
        billboard: {
          image: this.createLandslideIcon(poi.riskLevel),
          width: 50,
          height: 50,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          scaleByDistance: new Cesium.NearFarScalar(500, 1.2, 8000, 0.6),
          heightReference: Cesium.HeightReference.CLAMP_TO_GROUND
        },
        label: {
          text: poi.name,
          font: '14pt sans-serif',
          pixelOffset: new Cesium.Cartesian2(0, -60),
          fillColor: Cesium.Color.WHITE,
          outlineColor: Cesium.Color.BLACK,
          outlineWidth: 3,
          style: Cesium.LabelStyle.FILL_AND_OUTLINE,
          scaleByDistance: new Cesium.NearFarScalar(500, 1.0, 8000, 0.5),
          heightReference: Cesium.HeightReference.CLAMP_TO_GROUND
        },
        landslideData: poi
      });

    });

    // 해당 지역으로 카메라 이동
    const minLon = Math.min(...regionPOIs.map(poi => poi.longitude));
    const maxLon = Math.max(...regionPOIs.map(poi => poi.longitude));
    const minLat = Math.min(...regionPOIs.map(poi => poi.latitude));
    const maxLat = Math.max(...regionPOIs.map(poi => poi.latitude));

    const padding = 0.002;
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

    // 매니페스트 수정된 전체 데이터 로드
    this.loadLandslideData();
    this.setupClickHandler();
  }

  showRegionDetailPopup(regionName: string, regionPOIs: any[]): void {
    this.selectedRegion = regionName;
    this.selectedRegionPOIs = regionPOIs;
    this.showRegionDetailModal = true;
  }

  closeRegionDetailModal(): void {
    this.showRegionDetailModal = false;
    this.selectedRegion = '';
    this.selectedRegionPOIs = [];
  }

  getRegionAnomalyCount(regionName: string): number {
    const regionData = this.displacementData.filter(data => data.location === regionName);
    const recentData = regionData.slice(-10);
    return recentData.filter(data => 
      Math.abs(data.pitch) > 0.06 || Math.abs(data.roll) > 0.08
    ).length;
  }

  getRegionStatus(regionName: string): string {
    const anomalyCount = this.getRegionAnomalyCount(regionName);
    if (anomalyCount >= 5) return '위험';
    if (anomalyCount >= 2) return '주의';
    return '정상';
  }

  getCurrentTime(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const day = now.getDate().toString().padStart(2, '0');
    const hour = now.getHours().toString().padStart(2, '0');
    const minute = now.getMinutes().toString().padStart(2, '0');
    return `${year}-${month}-${day}-${hour}:${minute}`;
  }

  ngOnDestroy(): void {
    if (this.realtimeUpdateInterval) {
      clearInterval(this.realtimeUpdateInterval);
    }
    
    // POI 제거
    if (this.viewer) {
      this.viewer.entities.removeAll();
    }
  }
}
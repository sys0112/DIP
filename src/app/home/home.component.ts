import { AfterViewInit, ChangeDetectorRef, Component, ViewChild } from '@angular/core';
import { CesiumComponent } from '../cesium/cesium.component';
import { CesiumService } from '../cesium/service/cesium.service';
import { DataShareService } from '../main/common-service/data-share.service';
import { AreaViewerLevel, CesiumBackgroundService } from '../cesium/service/cesium-background.service';
import { CesiumTileService } from '../cesium/service/cesium-tile.service';
import { AuthService } from '../services/auth.service';
import { CctvComponentData } from '../interface/cctv.interface';
import { GlobalEvtService } from '../global-evt.service';
import { DamDataService, DamLevel } from '../components/popup/disaster/services/dam-data.service'

declare const Cesium: any;
declare const $:any;

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements AfterViewInit {
  menu: string = 'ALL'; // 기본값 설정
  showMenu: string ='calamityDept';

  @ViewChild(CesiumComponent) cesiumComponent: CesiumComponent | undefined;

  
  damLevels: DamLevel[] = [
    {
      facilityName: "단양군(단양1교)",
      observationCode: "1003645",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.00,
        caution: 4.50,
        serious: 5.50
      },
      latitude: 36.931304,
      longitude: 128.33573,
      orderCode: 0,
      groupName: "단양군",
      showObj: true
    },
    {
      facilityName: "충주시(탄금교)",
      observationCode: "1005605",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 5.00,
        caution: 5.50,
        serious: 6.50
      },
      latitude: 36.988623,
      longitude: 127.88904,
      orderCode: 0,
      groupName: "충주시",
      showObj: true
    },
    {
      facilityName: "단양군(상진대교)",
      observationCode: "1003644",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.50,
        caution: 5.00,
        serious: 6.00
      },
      latitude: 36.980458,
      longitude: 128.34527,
      orderCode: 0,
      groupName: "단양군",
      showObj: true
    },
    {
      facilityName: "충주시(명서교)",
      observationCode: "1003662",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 5.00,
        caution: 5.50,
        serious: 6.50
      },
      latitude: 37.070587,
      longitude: 128.02991,
      orderCode: 0,
      groupName: "충주시",
      showObj: true
    },
    {
      facilityName: "괴산군(수전교)",
      observationCode: "1004645",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.50,
        caution: 5.00,
        serious: 6.00
      },
      latitude: 36.76768,
      longitude: 127.84327,
      orderCode: 0,
      groupName: "괴산군",
      showObj:true
    },
    {
      facilityName: "제천시(청풍교)",
      observationCode: "1003655",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.50,
        caution: 5.00,
        serious: 6.00
      },
      latitude: 37.002769,
      longitude: 128.18007,
      orderCode: 0,
      groupName: "제천시",
      showObj: true
    },
    {
      facilityName: "충주시(목계교)",
      observationCode: "1005640",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 5.00,
        caution: 5.50,
        serious: 6.50
      },
      latitude: 37.076049,
      longitude: 127.88098,
      orderCode: 0,
      groupName: "충주시",
      showObj: true
    },
    {
      facilityName: "충주시(팔봉교)",
      observationCode: "1004685",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.50,
        caution: 5.00,
        serious: 6.00
      },
      latitude: 36.89966,
      longitude: 127.92112,
      orderCode: 0,
      groupName: "충주시",
      showObj: true
    },
    {
      facilityName: "충주시(향산리)",
      observationCode: "1004690",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.50,
        caution: 5.00,
        serious: 6.00
      },
      latitude: 36.925463,
      longitude: 127.92491,
      orderCode: 0,
      groupName: "충주시",
      showObj: true
    },
    {
      facilityName: "영동군(초강교)",
      observationCode: "3004685",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.50,
        caution: 5.00,
        serious: 6.00
      },
      latitude: 36.21118,
      longitude: 127.71592,
      orderCode: 0,
      groupName: "영동군",
      showObj: true
    },
    {
      facilityName: "청주시(여암교)",
      observationCode: "3011630",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.30,
        caution: 4.50,
        serious: 5.00
      },
      latitude: 36.772289,
      longitude: 127.5095,
      orderCode: 0,
      groupName: "청주시",
      showObj: true
    },
    {
      facilityName: "증평군(반탄교)",
      observationCode: "3011625",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 2.50,
        caution: 3.00,
        serious: 4.00
      },
      latitude: 36.784395,
      longitude: 127.57248,
      orderCode: 0,
      groupName: "증평군",
      showObj: true
    },
    {
      facilityName: "영동군(호탄리)",
      observationCode: "3004650",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.00,
        caution: 4.50,
        serious: 5.50
      },
      latitude: 36.131792,
      longitude: 127.65016,
      orderCode: 0,
      groupName: "영동군",
      showObj: true
    },
    {
      facilityName: "영동군(심천교)",
      observationCode: "3005690",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.50,
        caution: 5.00,
        serious: 6.00
      },
      latitude: 36.230963,
      longitude: 127.72173,
      orderCode: 0,
      groupName: "영동군",
      showObj: true
    },
    {
      facilityName: "옥천군(이원대교)",
      observationCode: "3006650",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.00,
        caution: 4.50,
        serious: 5.50
      },
      latitude: 36.240399,
      longitude: 127.66971,
      orderCode: 0,
      groupName: "옥천군",
      showObj: true
    },
    {
      facilityName: "보은군(산성교)",
      observationCode: "3007610",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 3.50,
        caution: 4.00,
        serious: 5.00
      },
      latitude: 36.52024,
      longitude: 127.71834,
      orderCode: 0,
      groupName: "보은군",
      showObj: true
    },
    {
      facilityName: "보은군(이평교)",
      observationCode: "3007620",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 2.50,
        caution: 3.00,
        serious: 4.00
      },
      latitude: 36.48963,
      longitude: 127.72273,
      orderCode: 0,
      groupName: "보은군",
      showObj: true
    },
    {
      facilityName: "보은군(탄부교)",
      observationCode: "3007640",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 3.50,
        caution: 4.00,
        serious: 5.00
      },
      latitude: 36.437284,
      longitude: 127.8115,
      orderCode: 0,
      groupName: "보은군",
      showObj: true
    },
    {
      facilityName: "옥천군(산계교)",
      observationCode: "3007660",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.00,
        caution: 4.50,
        serious: 6.00
      },
      latitude: 36.318124,
      longitude: 127.75832,
      orderCode: 0,
      groupName: "옥천군",
      showObj: true
    },
    {
      facilityName: "청주시(흥덕교)",
      observationCode: "3011645",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.00,
        caution: 4.50,
        serious: 5.50
      },
      latitude: 36.646577,
      longitude: 127.48137,
      orderCode: 0,
      groupName: "청주시",
      showObj: true
    },
    {
      facilityName: "청주시(팔결교)",
      observationCode: "3011635",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.50,
        caution: 5.00,
        serious: 6.00
      },
      latitude: 36.714655,
      longitude: 127.47539,
      orderCode: 0,
      groupName: "청주시",
      showObj: true
    },
    {
      facilityName: "청주시(환희교)",
      observationCode: "3011660",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 3.40,
        caution: 3.90,
        serious: 4.90
      },
      latitude: 36.673825,
      longitude: 127.36267,
      orderCode: 0,
      groupName: "청주시",
      showObj: true
    },
    {
      facilityName: "청주시(미호천교)",
      observationCode: "3011665",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 7.00,
        caution: 7.50,
        serious: 8.50
      },
      latitude: 36.623383,
      longitude: 127.35081,
      orderCode: 0,
      groupName: "청주시",
      showObj: true
    },
    {
      facilityName: "진천군(신정교)",
      observationCode: "3011615",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 1.80,
        caution: 2.00,
        serious: 2.50
      },
      latitude: 36.855179,
      longitude: 127.46228,
      orderCode: 0,
      groupName: "진천군",
      showObj: true
    },
    {
      facilityName: "괴산군(목도교)",
      observationCode: "1004693",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 5.20,
        caution: 5.50,
        serious: 6.50
      },
      latitude: 36.86985,
      longitude: 127.85591,
      orderCode: 0,
      groupName: "괴산군",
      showObj: true
    },
    {
      facilityName: "단양군(오사리)",
      observationCode: "1003630",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.00,
        caution: 4.50,
        serious: 5.50
      },
      latitude: 37.102716,
      longitude: 128.51368,
      orderCode: 0,
      groupName: "단양군",
      showObj: true
    },
    {
      facilityName: "단양군(북벽교)",
      observationCode: "1003632",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.50,
        caution: 5.00,
        serious: 6.00
      },
      latitude: 37.085226,
      longitude: 128.48541,
      orderCode: 0,
      groupName: "단양군",
      showObj: true
    },
    {
      facilityName: "옥천군(산계리)",
      observationCode: "3007670",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.00,
        caution: 4.50,
        serious: 5.50
      },
      latitude: 36.314501,
      longitude: 127.73559,
      orderCode: 0,
      groupName: "옥천군",
      showObj: true
    },
    {
      facilityName: "영동군(금상교)",
      observationCode: "3005670",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.50,
        caution: 5.00,
        serious: 6.00
      },
      latitude: 36.225915,
      longitude: 127.91264,
      orderCode: 0,
      groupName: "영동군",
      showObj: true
    },
    {
      facilityName: "영동군(율리)",
      observationCode: "3005680",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.00,
        caution: 4.50,
        serious: 5.50
      },
      latitude: 36.230747,
      longitude: 127.80578,
      orderCode: 0,
      groupName: "영동군",
      showObj: true
    },
    {
      facilityName: "영동군(양강교)",
      observationCode: "3004690",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 5.00,
        caution: 5.50,
        serious: 6.50
      },
      latitude: 36.212087,
      longitude: 127.70758,
      orderCode: 0,
      groupName: "영동군",
      showObj: true
    },
    {
      facilityName: "영동군(영동제2교)",
      observationCode: "",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.50,
        caution: 5.00,
        serious: 6.00
      },
      latitude: 36.177863,
      longitude: 127.77321,
      orderCode: 0,
      groupName: "영동군",
      showObj: true
    },
    {
      facilityName: "영동군(백화교)",
      observationCode: "3005675",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.00,
        caution: 4.50,
        serious: 5.50
      },
      latitude: 36.259947,
      longitude: 127.89682,
      orderCode: 0,
      groupName: "영동군",
      showObj: true
    },
    {
      facilityName: "제천시(부수동교)",
      observationCode: "1003658",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.00,
        caution: 4.20,
        serious: 5.00
      },
      latitude: 37.14885,
      longitude: 128.00902,
      orderCode: 0,
      groupName: "제천시",
      showObj: true
    },
    {
      facilityName: "제천시(팔송교)",
      observationCode: "1003660",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.50,
        caution: 5.00,
        serious: 6.00
      },
      latitude: 37.147196,
      longitude: 128.11969,
      orderCode: 0,
      groupName: "제천시",
      showObj: true
    },
    {
      facilityName: "제천시(구곡교)",
      observationCode: "1003661",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.50,
        caution: 5.00,
        serious: 6.00
      },
      latitude: 37.112044,
      longitude: 128.10618,
      orderCode: 0,
      groupName: "제천시",
      showObj: true
    },
    {
      facilityName: "괴산군(비도교)",
      observationCode: "1004646",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 3.00,
        caution: 3.20,
        serious: 4.00
      },
      latitude: 36.789956,
      longitude: 127.87813,
      orderCode: 0,
      groupName: "괴산군",
      showObj: true
    },
    {
      facilityName: "충주시(국원대교)",
      observationCode: "1004695",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 5.00,
        caution: 5.50,
        serious: 6.50
      },
      latitude: 36.966086,
      longitude: 127.87151,
      orderCode: 0,
      groupName: "충주시",
      showObj: true
    },
    {
      facilityName: "괴산군(추산교)",
      observationCode: "1004670",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.00,
        caution: 4.50,
        serious: 5.50
      },
      latitude: 36.893749,
      longitude: 127.81423,
      orderCode: 0,
        groupName: "괴산군",
      showObj: true
    },
    {
      facilityName: "단양군(우화교)",
      observationCode: "1003646",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.00,
        caution: 4.50,
        serious: 5.50
      },
      latitude: 36.933645,
      longitude: 128.31903,
      orderCode: 0,
      groupName: "단양군",
      showObj: true
    },
    {
      facilityName: "청주시(옥화1교)",
      observationCode: "1004620",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.50,
        caution: 5.00,
        serious: 6.00
      },
      latitude: 36.615333,
      longitude: 127.70154,
      orderCode: 0,
      groupName: "청주시",
      showObj: true
    },
    {
      facilityName: "보은군(대양교)",
      observationCode: "3007645",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 3.50,
        caution: 4.00,
        serious: 5.00
      },
      latitude: 36.421737,
      longitude: 127.79834,
      orderCode: 0,
      groupName: "보은군",
      showObj: true
    },
    {
      facilityName: "단양군(덕천교)",
      observationCode: "1003642",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.50,
        caution: 5.00,
        serious: 6.00
      },
      latitude: 37.005528,
      longitude: 128.38917,
      orderCode: 0,
      groupName: "단양군",
      showObj: true
    },
    {
      facilityName: "단양군(가대교)",
      observationCode: "1003636",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.00,
        caution: 4.50,
        serious: 5.50
      },
      latitude: 37.040042,
      longitude: 128.40511,
      orderCode: 0,
      groupName: "단양군",
      showObj: true
    },
    {
      facilityName: "진천군(금곡교)",
      observationCode: "3011617",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 2.50,
        caution: 3.00,
        serious: 4.00
      },
      latitude: 36.846933,
      longitude: 127.53187,
      orderCode: 0,
      groupName: "진천군",
      showObj: true
    },
    {
      facilityName: "청주시(용평교)",
      observationCode: "3011643",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 4.00,
        caution: 4.50,
        serious: 5.50
      },
      latitude: 36.611903,
      longitude: 127.49781,
      orderCode: 0,
      groupName: "청주시",
      showObj: true
    },
    {
      facilityName: "진천군(가산교)",
      observationCode: "3011620",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 2.50,
        caution: 3.00,
        serious: 4.00
      },
      latitude: 36.876413,
      longitude: 127.47716,
      orderCode: 0,
      groupName: "진천군",
      showObj: true
    },
    {
      facilityName: "진천군(인산리)",
      observationCode: "3011623",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 2.50,
        caution: 3.00,
        serious: 4.00
      },
      latitude: 36.865932,
      longitude: 127.50603,
      orderCode: 0,
      groupName: "진천군",
      showObj: true
    },
    {
      facilityName: "진천군(오갑교)",
      observationCode: "3011624",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 2.50,
        caution: 3.00,
        serious: 4.00
      },
      latitude: 36.845812,
      longitude: 127.50487,
      orderCode: 0,
      groupName: "진천군",
      showObj: true
    },
    {
      facilityName: "옥천군(옥각교)",
      observationCode: "3008630",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 3.40,
        caution: 3.90,
        serious: 4.90
      },
      latitude: 36.318337,
      longitude: 127.55569,
      orderCode: 0,
      groupName: "옥천군",
      showObj: true
    },
    {
      facilityName: "음성군(총천교)",
      observationCode: "1007610",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 3.20,
        caution: 3.50,
        serious: 4.30
      },
      latitude: 37.070646,
      longitude: 127.60457,
      orderCode: 0,
      groupName: "음성군",
      showObj: true
    },
    {
      facilityName: "청주시(대청댐)",
      observationCode: "3008110",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 64.00,
        caution: 66.00,
        serious: 70.00
      },
      latitude: 36.47787,
      longitude: 127.4807,
      orderCode: 0,
      groupName: "청주시",
      showObj: true
    },
    {
      facilityName: "진안군(용담댐)",
      observationCode: "3001110",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 62.00,
        caution: 64.00,
        serious: 68.00
      },
      latitude: 35.945174,
      longitude: 127.52459,
      orderCode: 0,
      groupName: "진안군",
      showObj: true
    },
    {
      facilityName: "충주시(충주댐)",
      observationCode: "1003110",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 138.00,
        caution: 140.00,
        serious: 144.00
      },
      latitude: 37.00655,
      longitude: 127.9929,
      orderCode: 0,
      groupName: "충주시",
      showObj: true
    },
    {
      facilityName: "괴산군(괴산댐)",
      observationCode: "1004310",
      stage: "정상",
      currentLevel: 0,
      warningLevels: {
        attention: 130.00,
        caution: 132.00,
        serious: 136.00
      },
      latitude: 36.75938,
      longitude: 127.8433,
      orderCode: 0,
      groupName: "괴산군",
      showObj: true
    }
  ];

  constructor(private cesiumService: CesiumService,
              private dataShareService: DataShareService,
              private cesiumBackgroundService: CesiumBackgroundService,
              private cesiumTileService: CesiumTileService,
              public authService: AuthService,
              public globalEvtSvc: GlobalEvtService,
              private cdr: ChangeDetectorRef,  // ChangeDetectorRef 추가
              private damDataService: DamDataService
              ) { }


  title = 'Urban and City Flood AI Simulation Anti Disaster System';

  /** viewer 객체 **/
  viewer: any = undefined;
  subViewer: any = undefined;

  /** 빌딩 타일 객체 **/
  buildingTile: any = undefined;

  chartActive:boolean = true;
  chartDetailActive:boolean = true;

  /** 하단 높이, 각도 정보 **/
  cameraHeight: any = '';
  cameraAngle = '';

  ngOnInit() {
    this.damDataService.setDamLevels(this.damLevels); // 데이터 설정
  }

  setMenu(menuType: string) {
    this.globalEvtSvc.menuEvt.emit(menuType);
  }
  ngAfterViewInit(): void {
    // viewer 초기화를 setTimeout으로 감싸기
    setTimeout(() => {
      this.viewer = this.cesiumService.initViewer();
      this.viewer.scene.screenSpaceCameraController.minimumZoomDistance = 500;
      this.viewer.scene.screenSpaceCameraController.maximumZoomDistance = 200000;
      this.cesiumBackgroundService.loadArea2(this.viewer);

      this.viewer.camera.moveEnd.addEventListener(() => {
        this.cameraHeight = this.viewer.camera.positionCartographic.height.toFixed(0);
        this.cameraAngle = Math.abs(Cesium.Math.toDegrees(this.viewer.camera.pitch)).toFixed(1);
        if (this.cameraHeight > 50000) {
          this.cesiumBackgroundService.showArea(this.viewer, AreaViewerLevel.HIGH);
        } else {
          this.cesiumBackgroundService.showArea(this.viewer, AreaViewerLevel.MIDDLE);
        }
      });

      this.buildingTile = this.cesiumTileService.load3DBuildingTile(this.viewer);
      $('.cesium-viewer-bottom').hide();

      // 변화 감지 수동 실행
      this.cdr.detectChanges();
    });
  }


  /** cctv 컴포넌트 활성화 유무 **/
  cctvComponentActive: boolean | undefined = false;
  cctvComponentData: CctvComponentData | undefined;

  onClickChartDetail($event: { chartType: string, chartData: any, chartDataType: string }) {}

  onSubViewer($event: {subViewerState: any}) {
    if($event.subViewerState == 'open') {
      this.cesiumComponent?.openSubViewer();
      this.subViewer = this.cesiumService.initSubViewer();
    }
    else {
      this.subViewer = null;
      this.cesiumService.destroySubViewer();
      this.cesiumComponent?.closeSubViewer();
    }
  }

  openPopup() {
    // http://localhost:4200/cctv
    const domain = window.location.origin;
    window.open(domain+'/cctv', 'cctv', 'width=800, height=600, left=100, top=100');
  }

  setDeptName(menu: string) {
    this.showMenu = menu;
    this.globalEvtSvc.DeptNameEvt.emit(menu);
}
}

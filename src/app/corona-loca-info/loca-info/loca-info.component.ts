import {AfterViewChecked, Component, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {LocaInfoService} from "../loca-info.service";
import {MatLegacyDialog as MatDialog} from "@angular/material/legacy-dialog";
import {SnackbarService} from "../../snackbar/snackbar.service";
import {TaskDialogComponent} from "../../task/task-main/task-dialog.component";
import {AuthenticationService} from "../../sign/authentication.service";
import {SignService} from "../../sign/sign.service";
import {CoronaDangerInfo, CoronaHttpService, MapSearchInfo} from '../../infection/corona-http.service';

export enum LocalInfoDispType {
  Default,
  Detail
}

@Component({
  selector: 'app-loca-info',
  templateUrl: './loca-info.component.html',
  styleUrls: ['./loca-info.component.css']
})
export class LocaInfoComponent implements OnInit, AfterViewChecked, OnDestroy {
  /**
   * 위험도 타입 기술
   */
  coronaDangerType = 0;
  coronaDangerInfo: CoronaDangerInfo = {
    danger: "0",
    lisk: 0,
    aroundCount: 0
  };
  locaInfo: MapSearchInfo = {
    id: 0,
    pl: "",
    lat: "",
    lon: "",
    addr: ""
  };
  @ViewChild("locaInfoCompo") locaInfoCompo: any;
  mapSearchInfo: any;
  localInfoDispType: LocalInfoDispType = 0;
  nowDate = new Date();

  constructor(private locaInfoSvc: LocaInfoService, private dialog: MatDialog,
              private snackBarSvc: SnackbarService, private coronaHttpSvc: CoronaHttpService,
              private authSvc: AuthenticationService, private signSvc: SignService) { }

  ngOnInit(): void {
    this.locaInfoAndDangerInfoSub();
    this.locaInfoSub();
    this.dangerInfoSub();
  }
  ngOnDestroy(): void {
  }

  /**
   * @deprecated
   * Debugger시 임시로 호출하기 위하여 주석 처리
   */
  ngAfterViewChecked(): void {
    // this.dispLocaInfoCompo(1);
  }

  /**
   * 지역정보를 가시화하기 위한 모달창을 생성하기 위한 구독함수
   */
  locaInfoAndDangerInfoSub(): any {
    this.locaInfoSvc.locaInfoAndDangerInfoShowEvent.subscribe(p => {
      if (p.lon === undefined || p.lat === undefined || p === undefined) {
        this.dispLocaInfoCompo(0);
        return;
      }
      this.locaInfoInit(p);
      this.coronaDangerInfoInit(parseFloat(p.lon), parseFloat(p.lat));
    });
  }

  /**
   * 코로나 "위치" 정보를 업데이트 하기 위한 구독 함수
   * 현재 창을 활성화 상태로 변경합니다
   */
  locaInfoSub(): any {
    this.locaInfoSvc.locaInfoEvent.subscribe(p => {
      if(p === undefined) {
        this.dispLocaInfoCompo(0);
        return;
      }
      this.locaInfoInit(p);
    });
  }

  /**
   * 코로나 "위험" 정보를 업데이트 하기 위한 구독 함수
   */
  dangerInfoSub(): any {
    this.locaInfoSvc.dangerInfoEvent.subscribe( p => {
      this.coronaDangerInfo = p;
    });
  }

  /**
   * lon, lat에 대해서 코로나 위험 정보를 가지고입니다
   * @param lon 위도정보
   * @param lat 경도정보
   */
  coronaDangerInfoInit(lon: number, lat: number): void {
    this.coronaHttpSvc.getCoronaDangerCount(lon, lat).subscribe( p => {
      if (p.danger === undefined) {
        return;
      }
      this.dispDangerType(parseFloat(p.danger));
      this.coronaDangerInfo = p;
    });
  }

  /**
   * 지역정보를 컴포넌트에 초기화 하고 가시화 하는 상태로 변경합니다
   * @param locaInfo 모달을 구성하는 객체정보
   */
  locaInfoInit(locaInfo: MapSearchInfo): any {
    this.locaInfo = locaInfo;
    this.dispLocaInfoCompo(1);
  }

  /**
   * 위험 정보 가시화 패널 상태를 변경합니다
   * @param dangerVal 위험수치
   */
  dispDangerType(dangerVal: number): void {
    if (dangerVal >= 70) {
      this.coronaDangerType = 2;
    } else if (dangerVal > 40) {
      this.coronaDangerType = 1;
    } else {
      this.coronaDangerType = 0;
    }
  }

  /**
   * 화면을 가시화합니다
   * @param dispType 화면 가시화 타입 0 : 숨김, 1 : 가시화
   */
  dispLocaInfoCompo(dispType: number): any {
    if (dispType === 0) {
      this.locaInfoCompo.nativeElement.classList.add("hide");
      this.locaInfoCompo.nativeElement.style.display = `none`;
    } else {
      this.locaInfoCompo.nativeElement.classList.remove("hide");
      this.locaInfoCompo.nativeElement.style.display = `block`;
    }
  }

  /**
   * 현재 위치를 추가합니다
   */
  addCoronaLoca(): any {
    if(!this.signSvc.isLoginModal()) {
      return;
    }
    this.showModal();
  }

  /**
   * 핸재 위치를 등록하는 모달을 활성화합니다
   */
  showModal(): any {
    const dialogRef = this.dialog.open(TaskDialogComponent, {
      width: '300px'
    });

    dialogRef.afterClosed().subscribe(taskId => {
      this.coronaHttpSvc.postLocation(this.locaInfo.id, taskId).subscribe(p => {
        this.snackBarSvc.confirmSnackBar();
      });
    });
  }

  onScroll(): void {
    console.log('scrolled!!');
  }

  selectLoca(location: any): void {
    console.log('fly to');
  }
}

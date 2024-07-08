import {Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import * as $ from "jquery";
import {CoronaHttpService, MapSearchInfo, RecentMapSearchInfo} from "../corona-http.service";
import {LocaInfoService} from "../../corona-loca-info/loca-info.service";
import {HttpClient} from "@angular/common/http";
import {ViewerService} from "../../viewer.service";
import {AppService} from "../../app.service";

declare const Cesium: any;

@Component({
  selector: 'app-search-menu',
  templateUrl: './search-menu.component.html',
  styleUrls: ['./search-menu.component.css']
})
export class SearchMenuComponent implements OnInit {
  mapSearchInfo: Array<MapSearchInfo> = [];
  recentMapSearchInfo: Array<RecentMapSearchInfo> = [];
  viewer: any;

  constructor(private locaInfoSvc: LocaInfoService, private coronaSvc: CoronaHttpService,
              private viewerSvc: ViewerService, private appSvc: AppService) { }

  ngOnInit(): void {
  }

  /**
   * Http로 위치를 통하여 해당 위치를 찾을 수 있는 주소 정보를 리턴합니다
   * @param location 위치 정보
   */
  setMapLocation(location: string): void {
    this.coronaSvc.getLocationList(location).subscribe(p => {
      this.mapSearchInfo = p;
    });
  }

  onScroll(): any {
    console.log('scrolled!!');
  }

  /**
   * 장소를 선택합니다
   * @param location
   */
  selectLoca(location: MapSearchInfo): any {
    const recentMapsearchInfo: RecentMapSearchInfo = {
      id: location.id,
      lon: location.lon,
      addr: location.addr,
      date: new Date(),
      lat: location.lat,
      pl: location.pl,
    };
    this.recentMapSearchInfo.unshift(recentMapsearchInfo);
    this.viewerSvc.emptyPLEntitiy();
    this.locaInfoSvc.addLocaInfoAndDangerInfoShow(location);
    this.flyTo(location);
  }

  /**
   * 장소를 선택합니다
   * @param location
   */
  selectRecentLoca(location: MapSearchInfo): any {
    this.viewerSvc.emptyPLEntitiy();
    this.locaInfoSvc.addLocaInfoAndDangerInfoShow(location);
    this.flyTo(location);
  }

  /**
   * 특정 좌표로 이동을 합니다.
   * @param location
   */
  flyTo(mapSearchInfo: MapSearchInfo): any {
    const pl = mapSearchInfo.pl;
    const lon = mapSearchInfo.lon;
    const lat = mapSearchInfo.lat;
    if (pl === undefined || lon === undefined || lat === undefined) {
      return;
    }
    this.viewerSvc.flyTo(parseFloat(lon), parseFloat(lat), 2000);
    this.viewerSvc.createPointAndLabel("sample", pl, parseFloat(lon), parseFloat(lat));
  }

  closeMenu(): any {
    this.appSvc.addAppMenuToggle(0);
  }
}

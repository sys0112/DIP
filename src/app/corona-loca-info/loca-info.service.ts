import {Injectable, Output, EventEmitter} from '@angular/core';
import {Observable} from "rxjs";
import {LocalInfoDispType} from "./loca-info/loca-info.component";
import {CoronaDangerInfo, MapSearchInfo} from '../infection/corona-http.service';

@Injectable({
  providedIn: 'root'
})
export class LocaInfoService {

  constructor() { }

  @Output() locaInfoAndDangerInfoShowEvent = new EventEmitter<MapSearchInfo>();
  @Output() dangerInfoEvent = new EventEmitter<CoronaDangerInfo>();
  @Output() locaInfoEvent = new EventEmitter<MapSearchInfo>();
  @Output() areaInfoEvent = new EventEmitter<Array<MapSearchInfo>>();

  /**
   * 코로나 창 활성화, 위치정보(Value), 위험정보(Http) Update를 위한 구독함수 호출
   *
   * @param value
   */
  addLocaInfoAndDangerInfoShow(value: MapSearchInfo): any {
    this.locaInfoAndDangerInfoShowEvent.emit(value);
  }

  /**
   * 코로나 창 활성화, 위치정보(Value), 위험정보(Value) Update를 위한 구독함수 호출
   * @param value
   */
  addLocaInfoWithDangerInfoShow(cdi: CoronaDangerInfo, msi: MapSearchInfo): any {
    this.dangerInfoEvent.emit(cdi);
    this.locaInfoEvent.emit(msi);
  }

}

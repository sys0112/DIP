import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {CfgService} from "../config/cfg.service";
import {Observable} from "rxjs";
import {map} from "rxjs/operators";
import {AuthenticationService} from '../sign/authentication.service';
/**
 * 현재 코로나 현황 상태에 대한 데이터 구조를 정의
 */
export interface CoronaStatus {
  /**
   * 아이디
   */
  id?: number;
  /**
   * 확진환자
   */
  cfmPat: string;
  /**
   * 검사중
   */
  udrIsp: string;
  /**
   * 격리해제
   */
  qutn: string;
  /**
   * 사망자
   */
  dead: string;
  /**
   * 확진환자 실시간 변동 사항
   */
  cfmPatItvl: string;
  /**
   * 검사중 실시간 변동 사항
   */
  udrIspItvl: string;
  /**
   * 격리해제 실시간 변동 사항
   */
  qutnItvl: string;
  /**
   * 사망자 실시간 변동 사항
   */
  deadItvl: string;
  /**
   * 생성일자
   */
  createDate?: string;
  /**
   * 수정일자
   */
  modifiedDate?: string;
}

/**
 * 현재 코로나 현황 상태 가시화 대한 데이터 구조를 정의
 */
export interface CoronaStatusInfo {
  // 확진환자
  cfmPat: string;
  // 검사중
  udrIsp: string;
  // 격리해제
  qutn: string;
  // 사망자
  dead: string;
  // 확진환자
  cfmPatItvl: string;
  // 검사중
  udrIspItvl: string;
  // 격리해제
  qutnItvl: string;
  // 사망자
  deadItvl: string;
  // 확진환자
  cfmPatUpDown: string;
  // 검사중
  udrIspUpDown: string;
  // 격리해제
  qutnUpDown: string;
  // 사망자
  deadUpDown: string;
}

/**
 * 최상위 GeoLocation 자료구조를 정의
 */
export interface GeoLoca {
  lon: number;
  lat: number;
}

/**
 * restAPI를 통하여 코로나 위치 정보에 대한 데이터 구조를 정의
 */
export interface CoronaGeoLoca extends GeoLoca {
  value: number;
  place: string;
  date: string;
}

/**
 * restAPI를 통하여 코로나 발생 정보를 받기위한 데이터 구조를 정의
 */
export interface GeoLocaRadi extends GeoLoca {
  radi: number;
}

/**
 * restAPI를 통하여 나의 위치 정보에 대해서 저장합니다
 */
export interface CoronaGeoLocaSaved extends CoronaGeoLoca {
  taskId: number;
}

/**
 * HeatMap 가시화를 위한 데이터 구조를 정의
 */
export interface HeatMapGeoInfo {
  x: number;
  y: number;
  value: number;
}

/**
 * 남은 API 사용 정보에 대한 구조를 정의
 */
export interface AvailableApiCount {
  all: number;
  use: number;
}

/**
 * 위치 검색의 결과에 대한 자료구조를 정의
 */
export interface MapSearchInfo {
  id?: number;
  addr?: string;
  pl?: string;
  lon?: string;
  lat?: string;
}

/**
 * 코로나 위험 정보에 대한 자료구조를 정의
 */
export interface CoronaDangerInfo {
  aroundCount: number;
  danger: string;
  lisk: number;
}

/**
 * 최근 검색의 결과에 대한 자료구조를 정의
 */
export interface RecentMapSearchInfo extends MapSearchInfo{
  date: Date;
}

/**
 * 코로나 발생위치와 해당 지역에 대한 정보가 매핑된 데이터 구조를 정의합니다.
 */
export interface CoronaGeoInfo extends GeoLoca {
  address: string;
  type: string;
}

export interface CoronaRoute {
  routeId: number;
  routeAddr: string;
  routeLon: number;
  routeLat: number;
  routeTaskId: number;
}

export interface RankLocation {
  location: string;
  count: number;
}

@Injectable({
  providedIn: 'root'
})
export class CoronaHttpService {

  constructor(private httpClient: HttpClient, private autho: AuthenticationService) { }

  /**
   * 현재 코로나 상태에 대한 코로나 정보를 가져옵니다
   */
  getCoronaStatus(): Observable<CoronaStatus> {
    return this.httpClient.get<CoronaStatus>(`${CfgService.IP_ADDRESS1}/coronaRightData`);
  }

  /**
   * 코로나 맵을 가시화 하기 위한 전체 맵에 대한 코로나 정보를 가져옵니다.
   * @param durationType 기간
   */
  getCoronaDuration(durationType: number): Observable<Array<CoronaGeoLoca>> {
    return this.httpClient.get<Array<CoronaGeoLoca>>(`${CfgService.IP_ADDRESS1}/getDataDuration?duration=${durationType}`);
  }

  /**
   * 사용가능한 남은 API 정보를 가지고옵니다
   */
  getAvailableCount(): Observable<AvailableApiCount> {
    return this.httpClient.get<AvailableApiCount>(`${CfgService.IP_ADDRESS1}/getAvailableCount`);
  }

  /**
   * 특정 위치를 입력하면 해당 주소 정보에 대한 추천 정보가 가시화 됩니다.
   * @param locaName 특정 위치
   */
  getLocationList(locaName: string): Observable<Array<MapSearchInfo>> {
    return this.httpClient.get<Array<MapSearchInfo>>(`${CfgService.IP_ADDRESS2}/addToLogLat4?name=${locaName}`);
  }

  /**
   * 코로나 위치 정보를 입력합니다
   * @param coronaData
   */
  postCoronaData(coronaData: CoronaGeoLocaSaved): Observable<any> {
    return this.httpClient.post(`${CfgService.IP_ADDRESS2}/coronaGeoLoca`, coronaData);
  }

  /**
   * 위치 정보를 통하여 주변 코로나 정보를 가져 옵니다
   * @param locaArr
   */
  postCoronaDataByLoca(locaArr: Array<GeoLocaRadi>): Observable<Array<CoronaGeoInfo>> {
    return this.httpClient.post<Array<CoronaGeoInfo>>(`${CfgService.IP_ADDRESS1}/getAroundPoint`, locaArr);
  }

  /**
   * 이동 경로 추가
   * 반듯이 키워드 기반 목록 표출이 get방식으로 선행되어야 함.
   * @param locationsId http를 통해 얻은 location id
   * @param taskId 작업 id
   */
  postLocation(locationsId: number | undefined, taskId: number): Observable<Array<CoronaGeoInfo>> {
    const headers = this.autho.setAutoHeader();
    return this.httpClient.post<Array<CoronaGeoInfo>>(`${CfgService.IP_ADDRESS1}/locationsAdd`, {
      locations_id: locationsId,
      task_id: taskId
    },
      {
        headers
      });
  }

  /**
   * task를 기반으로 분석을 위한 코로나 위치 정보를 가지고 옵니다
   * @param taskId 테스크 아이디
   */
  getLocationsByTaskId(taskId: number): Observable<Array<CoronaRoute>> {
    const headers = this.autho.setAutoHeader();
    return this.httpClient.get<Array<CoronaRoute>>(`${CfgService.IP_ADDRESS2}/locationslookup?task_id=${taskId}`, {
      headers
    });
  }

  /**
   * 해당 위치에 대해서 코로나 위험 정보를 가지고 입니다.
   * @param lon
   * @param lat
   */
  getCoronaDangerCount(lon: number, lat: number): Observable<CoronaDangerInfo> {
    return this.httpClient.get<CoronaDangerInfo>(`${CfgService.IP_ADDRESS1}/getDangerCount?lat=${lat}&lon=${lon}`);
  }

  /**
   * 해당 위치에 대해서 코로나 위험 정보를 가지고 입니다.
   * @param lon
   * @param lat
   */
  getRankCorona(durationType: string): Observable<Array<RankLocation>> {
    return this.httpClient.get<Array<RankLocation>>(`${CfgService.IP_ADDRESS1}/getRankCorona?durationType=${durationType}`);
  }


}

import { Injectable } from '@angular/core';
import {Observable} from 'rxjs';
import {CfgService} from '../config/cfg.service';
import {HttpClient} from '@angular/common/http';
import {CoronaGeoLoca, CoronaHttpService} from '../infection/corona-http.service';

/**
 * 시간당 몇개의 자료를 수집했는가에 대하여 정의
 */
interface CrawlingHourData {
  // 0 ~ 24시간 나타냄
  hour: number;
  // 통계 개수
  cnt: number;
}
/**
 * 금일 몇개의 자료를 수집하였가는 정의한다.
 * 시간별 자료 수집 현황을 볼 수 있는 통계 자료를 제공한다.
 */
interface CrawlingHourDataWrap {
  // 오늘 수집한 자료 개수
  dayCnt: number;
  // 0-24 시까지 시간당 몇개의 자료를 수집했는지에 대한 집합
  hourStaticData: Array<CrawlingHourData>;
}

/**
 * 하루당 몇개의 자료를 수집했는가에 대하여 정의
 */
interface CrawlingDayData {
  // yyyy-MM-dd 일시
  day: Date;
  // 일시에 수집된 개수
  cnt: number;
}

/**
 * 가장 최근에 수집한 자료 일자에 대하여 정의
 * 한달간 얼마나 많은 자료를  수집했는지 정보를 가지고 와야함.
 * 없으면 0
 */
interface LatestCrawlingData {
  // 마지막으로 수집된 일시
  latestDate: Date;
  // 마지막일 기준으로 한달전 까지 자료를 가지고 온다.
  dayStaticCntDate: Array<CrawlingDayData>;
}

/**
 * 매달 몇개의 수집 기관에서 자료를 가지고 오는가에 대하여 정의
 */
interface CrawlingAgency {
  // 1 ~ 12월을 나타냄
  month: number;
  // 월간 수집된 개수
  cnt: number;
}

/**
 * 매달 몇개의 기관에서 자료를 가지고 오는가에 대하여 정의
 */
interface LatestCrawlingAgency {
  // 수집된 기관 총 개수
  latestAgencyData: number;
  // 현재 달 기준 -12개월 까지 매달 수집된 기관 개수(imsi 153으로 꽉 채워주면됨)
  monthStaticCntDate: Array<CrawlingAgency>;
}


/**
 * 금일 몇개의 자료를 수집하였가는 정의한다.
 * 시간별 자료 수집 현황을 볼 수 있는 통계 자료를 제공한다.
 */
interface LatestCrawlingSizeData {
  // 전체 수집 자료 개수
  latestSize: number;
  // 현재 월 기준으로 -12개월까지 통계 정보
  monthStaticCntData: Array<CrawlingHourData>;
}

/**
 * 크롤링 자료 수집 현황 확인
 */
interface LatestCrawlingGridData {
  id: number;
  // 크롤링 사이트 명
  crawlingSiteName: string;
  // 크롤링 사이트
  crawlingSite: string;
  // 크롤링 작동 여부
  crawlingState: boolean;
  // 크롤링한 자료 개수
  cnt: number;
  // 최근 수집 일시
  lastCrawlingDate: Date;
}

/**
 * 수집 자료 현황 그리드에 들어갈 스펙에 대하여 정의합니다
 */
interface LatestCrawlingGridData {
  data: Array<LatestCrawlingGridData>;
}

@Injectable({
  providedIn: 'root'
})
export class CrawlingHttpService {

  constructor(private coronaHttpSvc: CoronaHttpService, private httpClient: HttpClient) { }

  /**
   * 금일 자료 수집 개수를 가져옵니다.
   */
  getDayCrawlingData(): Observable<Array<CoronaGeoLoca>> {
    return this.coronaHttpSvc.getCoronaDuration(0);
  }

  /**
   * 금일 자료 수집 개수를 가져옵니다.
   */
  getAllCrawlingData(): Observable<Array<CoronaGeoLoca>> {
    return this.coronaHttpSvc.getCoronaDuration(0);
  }

  /**
   * 마지막 자료 수집일자 정보를 가져옵니다
   */
  getFinalCrawlingData(): Observable<any> {
    return this.httpClient.get<any>(`${CfgService.IP_ADDRESS1}/getDangerCount`);
  }

  /**
   * 전체 수집 기관 개수 정보를 가져옵니다
   */
  getCrawlingSite(): Observable<any> {
    return this.httpClient.get<any>(`${CfgService.IP_ADDRESS1}/getDangerCount`);
  }

  getSouthKoreaGeoJson(): Observable<any> {
    return this.httpClient.get<any>(`/data/south-korea.jso`);
  }
}

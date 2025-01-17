import {environment} from "../../environments/environment";
import {HttpParams} from "@angular/common/http";

/** 참조 API 정보
 * https://www.its.go.kr/opendata/opendataList?service=cctv#moveApi
 * **/
export class CctvRequest {

  apiKey:	string = environment.cctvAPIKey; // 공개키
  type:	string = 'ex';                     // 도로 유형(ex: 고속도로 / its: 국도)
  cctvType:	string = '1';                  // CCTV 유형(1: 실시간 스트리밍(HLS) / 2: 동영상 파일 / 3: 정지 영상)
  minX:	number = 0;                        // 최소 경도 영역
  maxX:	number = 0;                        // 최대 경도 영역
  minY:	number = 0;                        // 최소 위도 영역
  maxY:	number = 0;                        // 최대 위도 영역
  getType: string = 'json';                // 출력 결과 형식(xml, json / 기본: xml)

  constructor(minX:number, maxX:number, minY:number, maxY:number) {
    this.minX = minX;
    this.maxX = maxX;
    this.minY = minY;
    this.maxY = maxY;
  }

  getHttpParams():HttpParams {
    return new HttpParams()
      .set('apiKey', this.apiKey)
      .set('type', this.type)
      .set('cctvType', this.cctvType)
      .set('minX', this.minX)
      .set('maxX', this.maxX)
      .set('minY', this.minY)
      .set('maxY', this.maxY)
      .set('getType', this.getType);
  }
}

export interface CctvResponseInterface {
  response: {
    coordtype: string;       //	좌표타입
    datacount: number;       //	CCTV 개수
    data: Array<{
      roadsectionid: string;   //	도로 구간 ID
      filecreatetime: string;  //	파일 생성 시간(YYYYMMDDHH24MISS)
      cctvtype: string;        //	CCTV 유형(1: 실시간 스트리밍(HLS) / 2: 동영상 파일 / 3: 정지 영상)
      cctvurl: string;         //	CCTV 영상 주소
      cctvresolution: string;  //	CCTV 해상도
      coordx: string;          //	경도 좌표
      coordy: string;          //	위도 좌표
      cctvformat: string;      //	CCTV 형식
      cctvname: string;        //	CCTV 설치 장소명
    }>; //데이터
  }
}

export class CctvComponentData {
  isComponentActive: boolean = false;
  x: string = '0px';
  y: string = '0px';
  cctvName: string = '없음';
  url: string = '';
  entity: any;

  constructor(isComponentActive: boolean) {
    this.isComponentActive = isComponentActive;
  }

  static cctvComponentData(isComponentActive: boolean, x: string, y: string, cctvName: string, url: string) {
    let cctv: CctvComponentData = new CctvComponentData(isComponentActive);
    cctv.isComponentActive = isComponentActive;
    cctv.x = x;
    cctv.y = y;
    cctv.cctvName = cctvName;
    cctv.url = url;

    return cctv;
  }
}

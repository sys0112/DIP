import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

export interface DamLevel {
    facilityName: string;      // 관측소명
    observationCode: string;   // 관측소 코드
    stage: string;            // 단계
    currentLevel: number;     // 현재 수위
    warningLevels: {
      attention: number;      // 관심
      caution: number;       // 주의
      serious: number;       // 심각
    };
    latitude: number;
    longitude: number;
    status?: string;
    orderCode?: number; // 상태 순서
    groupName?: string; // 지역 이름
    showObj?: boolean; // 표시 여부
}

export interface WaterLevelData {
    wlobscd: string;    // 관측소 코드
    ymdhm: string;      // 관측시간
    wl: string;         // 수위
    fw: string;         // 유량
    links: any[];
}

export interface WaterLevelResponse {
    content: WaterLevelData[];
    links: any[];
}

@Injectable({
    providedIn: 'root', // root 주입으로 앱 전체에서 사용 가능
})
export class DamDataService {
    // 상태를 관리하는 BehaviorSubject 생성
    private damLevelsSubject = new BehaviorSubject<DamLevel[]>([]);
    // 구독 가능한 Observable 제공
    damLevels$ = this.damLevelsSubject.asObservable();

    // 수위 데이터 상태 관리
    private waterLevelSubject = new BehaviorSubject<WaterLevelResponse | null>(null);
    waterLevel$ = this.waterLevelSubject.asObservable();
  
    constructor(private http: HttpClient) {}

    private readonly API_KEY = '98FE9053-BB62-431E-ADE6-0BC54AEE023A';
    private readonly BASE_URL = 'https://api.hrfco.go.kr';
    
    private formatDate(date: Date): string {
      // 10분 빼기
      const adjustedDate = new Date(date.getTime() - 10 * 60 * 1000);
  
      const year = adjustedDate.getFullYear();
      const month = String(adjustedDate.getMonth() + 1).padStart(2, '0');
      const day = String(adjustedDate.getDate()).padStart(2, '0');
      const hours = String(adjustedDate.getHours()).padStart(2, '0');
      // 10분 단위로 내림
      const minutes = Math.floor(adjustedDate.getMinutes() / 10) * 10;
      const formattedMinutes = String(minutes).padStart(2, '0');
      return `${year}${month}${day}${hours}${formattedMinutes}`;
    }

    // 데이터를 설정하는 메서드
    setDamLevels(damLevels: DamLevel[]) {
        this.damLevelsSubject.next(damLevels); // 새로운 값 전송
    }

    // 현재 데이터를 반환하는 메서드
    getDamLevels(): DamLevel[] {
        return this.damLevelsSubject.getValue();
    }

    setWaterLevel(waterLevel: WaterLevelResponse) {
        this.waterLevelSubject.next(waterLevel);
    }

    getWaterLevel(observationCode: string): Observable<WaterLevelResponse> {
        const now = new Date();
        const end = this.formatDate(now);
        const start = this.formatDate(new Date(now.getTime() - 24 * 60 * 60 * 1000)); // 24시간 전
        console.log('start', start);
        console.log('end', end);
        const url = `${this.BASE_URL}/${this.API_KEY}/waterlevel/list/10M/${observationCode}/${start}/${end}.json`;
        return this.http.get<WaterLevelResponse>(url).pipe(
            tap((response) => {
            this.waterLevelSubject.next(response); // 상태 업데이트
            })
        );
    }
}
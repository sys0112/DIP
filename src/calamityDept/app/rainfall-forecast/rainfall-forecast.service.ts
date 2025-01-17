import { EventEmitter, Injectable, Output } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../environments/environment';

interface RainfallResponse {
  englishName: string;
  hcode: string;
  nin_tm: string;
  now_tm: string;
  six_tm: string;
  thr_tm: string;
}

interface RainfallStatus {
  status: string;
  color: string;
}

@Injectable({
  providedIn: 'root'
})
export class RainfallForecastService {
  private apiUrl = environment.rainfallAPI;
  @Output()
  rainFallFcstEvt = new EventEmitter<any>();

  constructor(private http: HttpClient) {}

  getRainfallData(cityInfo: string): Observable<RainfallResponse> {
    return this.http.get<RainfallResponse>(`${this.apiUrl}/rain?cityinfo=${cityInfo}`);
  }

  getStatus(rainfall: number): RainfallStatus {
    if (rainfall >= 70) {
      return { status: '위험', color: '#ff4444' };
    } else if (rainfall >= 50) {
      return { status: '경계', color: '#ffa700' };
    } else if (rainfall >= 30) {
      return { status: '주의', color: '#ffeb3b' };
    } else {
      return { status: '정상', color: '#4CAF50' };
    }
  }
}

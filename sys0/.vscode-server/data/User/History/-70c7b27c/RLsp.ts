import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})

export class ConfigService {
  private config: any = {};

  async load(): Promise<void> {
    const res = await fetch(environment.configUrl);  // 여기가 JSON 경로
    this.config = await res.json();
  }

  get(key: string): any {
    return this.config[key];
  }

  get vworldAPIKey(): string {
    return this.config['vworldAPIKey'];
  }
}

export class AuthService {
  private loggedIn = new BehaviorSubject<boolean>(false);
  private accessToken: string | null = null;

  constructor(private http: HttpClient) {
    // 저장된 토큰이 있다면 복원
    const token = localStorage.getItem('access_token');
    if (token) {
      this.accessToken = token;
      this.loggedIn.next(true);
    }
  }

  loginWithSecurityModule() {
    // OAuth 2.0 인증 페이지로 리다이렉트
    const params = new URLSearchParams({
      response_type: 'code',
      client_id: environment.CLIENT_ID,
      redirect_uri: environment.REDIRECT_URI,
      state: this.generateState()
    });

    window.location.href = `${environment.SECURITY_MODULE_URL}/oauth2.0/authorize?${params.toString()}`;
  }

  // Authorization Code를 Access Token으로 교환
  async handleAuthCallback(code: string): Promise<boolean> {
    try {
      const response: any = await this.http.post(`${environment.SECURITY_MODULE_URL}/oauth2.0/token`, {
        grant_type: 'authorization_code',
        code: code,
        redirect_uri: environment.REDIRECT_URI,
        client_id: environment.CLIENT_ID,
        client_secret: environment.CLIENT_SECRET
      }).toPromise();

      if (response && response.access_token) {
        this.setSession(response.access_token);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Token exchange failed:', error);
      return false;
    }
  }

  // 사용자 정보 가져오기
  getUserInfo(): Observable<any> {
    return this.http.get(`${environment.SECURITY_MODULE_URL}/security/user`, {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${this.accessToken}`
      })
    });
  }

  async logout() {
    try {
      // 서버 측 로그아웃
      await this.http.get(`${environment.SECURITY_MODULE_URL}/security/logout`, {
        headers: new HttpHeaders({
          'Authorization': `Bearer ${this.accessToken}`
        })
      }).toPromise();
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      this.accessToken = null;
      localStorage.removeItem('access_token');
      this.loggedIn.next(false);
    }
  }


  isLoggedIn(): boolean {
    return true;
  }

  private setSession(accessToken: string) {
    this.accessToken = accessToken;
    localStorage.setItem('access_token', accessToken);
    this.loggedIn.next(true);
  }

  private generateState(): string {
    // CSRF 방지를 위한 랜덤 문자열 생성
    return Math.random().toString(36).substring(2, 15);
  }
}

// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private SECURITY_SERVER = 'http://43.203.197.16:30000';
  private CLIENT_ID = '발급받은_클라이언트_ID';
  private CLIENT_SECRET = '발급받은_클라이언트_시크릿';
  private REDIRECT_URI = 'http://localhost:4200/callback'; // Angular 앱의 콜백 URI

  constructor(private http: HttpClient) {}

  // 시큐리티 모듈 로그인 페이지로 리다이렉트
  loginWithSecurityModule(): void {
    const authUrl = `${this.SECURITY_SERVER}/oauth2.0/authorize?` +
      `response_type=code&` +
      `redirect_uri=${encodeURIComponent(this.REDIRECT_URI)}&` +
      `client_id=${this.CLIENT_ID}`;

    window.location.href = authUrl;
  }

  // 인증 코드로 액세스 토큰 요청
  getAccessToken(code: string): Observable<any> {
    const body = {
      grant_type: 'authorization_code',
      code: code,
      redirect_uri: this.REDIRECT_URI,
      client_id: this.CLIENT_ID,
      client_secret: this.CLIENT_SECRET
    };

    return this.http.post(`${this.SECURITY_SERVER}/oauth2.0/token`, body)
      .pipe(
        tap(response => {
          if (response['access_token']) {
            localStorage.setItem('access_token', response['access_token']);
          }
        })
      );
  }

  // 사용자 정보 가져오기
  getUserInfo(): Observable<any> {
    const token = localStorage.getItem('access_token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    return this.http.get(`${this.SECURITY_SERVER}/security/user`, { headers });
  }

  // 로그아웃
  logout(): void {
    localStorage.removeItem('access_token');
    // 필요한 경우 추가적인 로그아웃 로직
  }

  // 로그인 상태 확인
  isLoggedIn(): boolean {
    return !!localStorage.getItem('access_token');
  }
}

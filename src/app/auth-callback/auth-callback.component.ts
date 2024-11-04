import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-auth-callback',
  template: '<div>처리중...</div>'
})
export class AuthCallbackComponent implements OnInit {
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {}

  async ngOnInit() {
    // URL에서 인증 코드 추출
    const code = this.route.snapshot.queryParamMap.get('code');

    if (code) {
      const success = await this.authService.handleAuthCallback(code);
      if (success) {
        // 메인 페이지로 리다이렉트
        this.router.navigate(['/']);
      } else {
        // 로그인 실패 처리
        alert('로그인에 실패했습니다.');
        this.router.navigate(['/']);
      }
    } else {
      this.router.navigate(['/']);
    }
  }
}

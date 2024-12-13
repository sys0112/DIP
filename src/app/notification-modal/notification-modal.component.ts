import { Component, OnInit } from '@angular/core';
import { NotificationService } from './notification.service';
import { HttpClient, HttpClientModule } from '@angular/common/http'; // HTTP 클라이언트
import { inject } from '@angular/core'; // inject로 HttpClient 인스턴스 주입

interface NotificationTypes {
  sms: boolean;
  email: boolean;
}

@Component({
  selector: 'app-notification-modal',
  templateUrl: './notification-modal.component.html',
  styleUrls: ['./notification-modal.component.css'],
})
export class NotificationModalComponent implements OnInit {
  private http = inject(HttpClient); // HttpClient 인스턴스 주입

  isNotificationModalVisible: boolean = false;

  notificationTypes: NotificationTypes = {
    sms: true,
    email: false
  };

  constructor(private notificationService: NotificationService) {}

  showNotificationModal() {
    this.isNotificationModalVisible = true;
  }

  closeNotificationModal() {
    this.isNotificationModalVisible = false;
  }

  onClick() {
    const emailData = {
      to: 'tlstjr8323@naver.com', // 수신자 이메일
      subject: '강우 경보', // 이메일 제목
      body: '강우 경보', // 이메일 내용
    };

    this.http.post<{ message: string }>('http://182.213.27.103:50016/send-email', emailData)
      .subscribe({
        next: (response) => alert(response.message), // 성공 메시지
        error: (err) => alert('Error sending email: ' + err.error.message), // 에러 메시지
      });
  }

  ngOnInit(): void {
    this.notificationService.noti.subscribe(() => {
      this.showNotificationModal();
    });
  }
}

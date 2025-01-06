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

    // 로컬 스토리지에서 데이터 가져오기
    const savedContacts = localStorage.getItem('emergencyContacts');
    if (!savedContacts) {
      alert('No emergency contacts found in localStorage.');
      return;
    }

    // JSON 파싱
    const contacts = JSON.parse(savedContacts);

     // 이메일 추출 (예: 충북 지역 이메일 가져오기)
    const contact = contacts.find((c: any) => c.region.includes('충')); // '충북' 지역 검색
    const email = contact?.email || 'default@example.com'; // 이메일이 없으면 기본 값 설정
 
    // 현재 시간 가져오기
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0'); // 월은 0부터 시작하므로 +1
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    // 제목에 포함할 현재 시간
    const currentTime = `${year}년 ${month}월 ${day}일 ${hours}시 ${minutes}분`;

    // 이메일 데이터
    const emailData = {
      to: email,  // 이메일 주소
      subject: `[도시침수 분석 알람] ${currentTime} 상황 정보입니다.`, // 이메일 제목
      body: '괴산군 강우량이 20mm 이상으로 호우 예보가 발생되었습니다.', // 이메일 내용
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

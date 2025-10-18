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
    const today = new Date().toISOString().split('T')[0]; // 'YYYY-MM-DD'
    const lastSentDate = localStorage.getItem('lastEmailSentDate');
  
    // 이미 오늘 보냈다면 차단
    // if (lastSentDate === today) {
    //   alert('오늘은 이미 알람 메일을 전송했습니다. 내일 다시 시도해 주세요.');
    //   return;
    // }
    // 로컬 스토리지에서 데이터 가져오기
    const savedContacts = localStorage.getItem('emergencyContacts');
    if (!savedContacts) {
      alert('No emergency contacts found in localStorage.');
      return;
    }

    // JSON 파싱
    const contacts = JSON.parse(savedContacts);

    // 이메일만 추출하여 세션 스토리지에 저장
    const emails = contacts.map((contact: any) => contact.email);
    sessionStorage.setItem('emergencyEmails', JSON.stringify(emails));

    // 현재 시간 가져오기
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    // 제목에 포함할 현재 시간
    const currentTime = `${year}년 ${month}월 ${day}일 ${hours}시 ${minutes}분`;

    // 이메일 데이터 템플릿
    const emailData = {
      subject: `[도시침수 분석 알람] ${currentTime} 상황 정보입니다.`, // 이메일 제목
      body: '괴산군 강우량이 30mm 이상으로 호우 예보가 발생되었습니다.', // 이메일 내용
    };

    // 이메일 발송 요청에 대한 백엔드 URL
    const emailDataToSend = {
      emails: emails,  // 이메일 주소 목록
      subject: emailData.subject,
      text: emailData.body
    };

    // 백엔드 서버로 이메일 발송 요청
    this.http.post<{ message: string }>('https://dosiwanc.shop:51017/send-emails', emailDataToSend)
      .subscribe({
        next: (response) => {
          alert('메일이 성공적으로 전송되었습니다.');
          // 세션 스토리지 비우기
          // localStorage.setItem('lastEmailSentDate', today);
          sessionStorage.removeItem('emergencyEmails');
        },
        error: (err) => alert('이메일 전송 중 오류 발생: ' + err.error.message)
      });
  }


  

  ngOnInit(): void {
    this.notificationService.noti.subscribe(() => {
      this.showNotificationModal();
    });
  }

}

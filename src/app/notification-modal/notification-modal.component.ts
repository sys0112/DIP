import { Component, OnInit } from '@angular/core';
import { NotificationService } from './notification.service';

interface NotificationTypes {
  sms: boolean;
  email: boolean;
}
@Component({
  selector: 'app-notification-modal',
  templateUrl: './notification-modal.component.html',
  styleUrls: ['./notification-modal.component.css']
})
export class NotificationModalComponent implements OnInit {
  isNotificationModalVisible: boolean = false;
  constructor(private notificationService: NotificationService) {
  }

  notificationTypes: NotificationTypes = {
    sms: true,
    email: false
  };
  showNotificationModal() {
    this.isNotificationModalVisible = true;
  }

  closeNotificationModal() {
    this.isNotificationModalVisible = false;
  }

  sendNotifications() {
    const selectedMethods: string[] = [];
    if (this.notificationTypes.sms) selectedMethods.push('문자');
    if (this.notificationTypes.email) selectedMethods.push('이메일');

    if (selectedMethods.length === 0) {
      alert('알림 수단을 하나 이상 선택해주세요.');
      return;
    }

    alert(`선택된 수단(${selectedMethods.join(', ')})으로 관계자들에게 알림이 발송되었습니다.`);
    this.closeNotificationModal();
  }

  ngOnInit(): void {
    this.notificationService.noti.subscribe((params) => {
      this.showNotificationModal();
    });
  }
}

import { Component, ChangeDetectorRef } from '@angular/core';
import { environment } from '../../../../../environments/environment'; 

interface EmergencyContact {
  region: string;
  email: string;
  mainContact: Contact;
  subContacts: Contact[];
}

interface Contact {
  role: string;
  name: string;
  department: string;
  phone: string;
}

@Component({
  selector: 'app-popup-edit-emergency-contacts',
  templateUrl: './edit-emergency-contacts.component.html',
  styleUrls: ['./edit-emergency-contacts.component.css']
})
export class ModalEditEmergencyContactsComponent {
  isModalVisible = false;
  isEditMode = false;
  hasUnsavedChanges = false;
  emergencyContacts: EmergencyContact[] = [];
  backupContacts: EmergencyContact[] = [];

  constructor(private cdr: ChangeDetectorRef) {
    this.loadContacts();
  }

  loadContacts() {
    // 환경 파일에서 emergencyContacts를 가져옵니다.
    if (environment.emergencyContacts) {
      this.emergencyContacts = [environment.emergencyContacts];
    } else {
      // 로컬 스토리지에서 가져옵니다.
      const savedContacts = localStorage.getItem('emergencyContacts');
      if (savedContacts) {
        this.emergencyContacts = JSON.parse(savedContacts);
      } else {
        // **로컬 스토리지에 기본값 저장** (데이터 없이 로컬 저장)
        localStorage.setItem('emergencyContacts', JSON.stringify([]));
        this.emergencyContacts = [];  // 빈 배열로 초기화
      }
    }
  }

  // loadContacts() {
  //   const savedContacts = localStorage.getItem('emergencyContacts');
  //   if (savedContacts) {
  //     this.emergencyContacts = JSON.parse(savedContacts);
  //   } else {
  //     // 초기 데이터 설정
  //     this.emergencyContacts = [
  //       {
  //         region: '충청북도 수자원 관리과',
  //         email: 'chungbukcb@gmail.com',
  //         mainContact: {
  //           role: '주무관',
  //           name: '윤종진',
  //           department: '하수도팀',
  //           phone: '043-220-4095'
  //         },
  //         subContacts: [
  //           {
  //             role: '주무관',
  //             name: '윤종진',
  //             department: '하수도팀',
  //             phone: '043-220-4095'
  //           }
  //         ]
  //       }
  //     ];
  //     // **로컬 스토리지에 기본값 저장**
  //     localStorage.setItem('emergencyContacts', JSON.stringify(this.emergencyContacts));
  //   }
  // }

  toggleEditMode() {
    this.isEditMode = true;
    // 편집 시작할 때 현재 데이터 백업
    this.backupContacts = JSON.parse(JSON.stringify(this.emergencyContacts));
  }
  
  showStatsModal() {
    this.isModalVisible = true;
    this.toggleEditMode();
    this.cdr.detectChanges();
  }

  closeModal(event: MouseEvent) {
    if (
      (event.target as HTMLElement).classList.contains('modal') ||
      (event.target as HTMLElement).classList.contains('close-button')
    ) {
      if (this.hasUnsavedChanges) {
        if (confirm('저장되지 않은 변경사항이 있습니다. 정말 닫으시겠습니까?')) {
          this.isModalVisible = false;
          this.isEditMode = false;
          this.hasUnsavedChanges = false;
          // 변경사항 취소 시 백업 데이터로 복원
          this.emergencyContacts = JSON.parse(JSON.stringify(this.backupContacts));
        }
      } else {
        this.isModalVisible = false;
        this.isEditMode = false;
      }
    }
  }

  markAsEdited() {
    this.hasUnsavedChanges = true;
  }

  saveChanges() {
    localStorage.setItem('emergencyContacts', JSON.stringify(this.emergencyContacts));
    this.hasUnsavedChanges = false;
    this.isModalVisible = false;
    // 저장 성공 시 현재 데이터를 새로운 백업으로 설정
    this.backupContacts = JSON.parse(JSON.stringify(this.emergencyContacts));
    localStorage.setItem('status', '1');
    alert('저장되었습니다.');
  }

  addNewRegion() {
    this.emergencyContacts.push({
      region: '',
      email: '',
        mainContact: {
        role: '',
        name: '',
        department: '',
        phone: ''
      },
      subContacts: []
    });
    this.markAsEdited();
  }

  deleteRegion(index: number) {
    if (confirm('해당 지역의 연락처를 삭제하시겠습니까?')) {
      this.emergencyContacts.splice(index, 1);
      this.markAsEdited();
    }
  }

  addNewSubContact(regionIndex: number) {
    this.emergencyContacts[regionIndex].subContacts.push({
      role: '',
      name: '',
      department: '',
      phone: ''
    });
    this.markAsEdited();
  }

  deleteSubContact(regionIndex: number, subIndex: number) {
    if (confirm('해당 담당자를 삭제하시겠습니까?')) {
      this.emergencyContacts[regionIndex].subContacts.splice(subIndex, 1);
      this.markAsEdited();
    }
  }
}

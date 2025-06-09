import { Component, ChangeDetectorRef } from '@angular/core';

interface EmergencyContact {
  region: string;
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
  selector: 'app-emergency-contacts',
  template: `
    <div class="modal" [class.show]="isModalVisible" (click)="closeModal($event)">
      <div class="modal-content" *ngIf="isModalVisible">
        <div class="modal-header">
          <h3>충청북도 상황대처 비상연락망</h3>
          <div class="header-controls">
            <button
              class="edit-btn"
              *ngIf="!isEditMode"
              (click)="toggleEditMode()"
            >
              편집
            </button>
            <ng-container *ngIf="isEditMode">
              <button class="add-region-btn" (click)="addNewRegion()">
                지역 추가
              </button>
              <button class="save-btn" (click)="saveChanges()">
                저장
              </button>
              <button class="cancel-btn" (click)="cancelEdit()">
                취소
              </button>
            </ng-container>
            <span class="close-button" (click)="closeModal($event)">&times;</span>
          </div>
        </div>
        <div class="modal-body">
          <div class="region-contacts" *ngFor="let contact of emergencyContacts; let regionIndex = index">
            <div class="region-header">
              <div class="region-title-edit">
                <ng-container *ngIf="isEditMode; else regionDisplay">
                  <input
                    [(ngModel)]="contact.region"
                    (change)="markAsEdited()"
                    placeholder="지역명"
                    class="edit-input"
                  />
                  <button class="delete-btn" (click)="deleteRegion(regionIndex)">삭제</button>
                </ng-container>
                <ng-template #regionDisplay>
                  <h4>{{ contact.region }}</h4>
                </ng-template>
              </div>
            </div>
            <div class="contact-grid">
              <div class="main-contact">
                <div class="contact-card primary">
                  <div class="contact-header">
                    <div class="contact-role">주요 담당자</div>
                  </div>
                  <div class="contact-info">
                    <ng-container *ngIf="isEditMode; else mainContactDisplay">
                      <input
                        [(ngModel)]="contact.mainContact.role"
                        (change)="markAsEdited()"
                        placeholder="직책"
                        class="edit-input"
                      />
                      <input
                        [(ngModel)]="contact.mainContact.name"
                        (change)="markAsEdited()"
                        placeholder="이름"
                        class="edit-input"
                      />
                      <input
                        [(ngModel)]="contact.mainContact.department"
                        (change)="markAsEdited()"
                        placeholder="부서"
                        class="edit-input"
                      />
                      <input
                        [(ngModel)]="contact.mainContact.phone"
                        (change)="markAsEdited()"
                        placeholder="전화번호"
                        class="edit-input"
                      />
                    </ng-container>
                    <ng-template #mainContactDisplay>
                      <div class="info-row role">{{ contact.mainContact.role }}</div>
                      <div class="info-row name">{{ contact.mainContact.name }}</div>
                      <div class="info-row department">{{ contact.mainContact.department }}</div>
                      <div class="info-row phone">
                        <a [href]="'tel:' + contact.mainContact.phone">{{ contact.mainContact.phone }}</a>
                      </div>
                    </ng-template>
                  </div>
                </div>
              </div>
              <div class="sub-contacts">
                <div class="contact-card" *ngFor="let subContact of contact.subContacts; let subIndex = index">
                  <div class="contact-header">
                    <div class="contact-role">담당자</div>
                    <button *ngIf="isEditMode" class="delete-btn" (click)="deleteSubContact(regionIndex, subIndex)">
                      삭제
                    </button>
                  </div>
                  <div class="contact-info">
                    <ng-container *ngIf="isEditMode; else subContactDisplay">
                      <input
                        [(ngModel)]="subContact.role"
                        (change)="markAsEdited()"
                        placeholder="직책"
                        class="edit-input"
                      />
                      <input
                        [(ngModel)]="subContact.name"
                        (change)="markAsEdited()"
                        placeholder="이름"
                        class="edit-input"
                      />
                      <input
                        [(ngModel)]="subContact.department"
                        (change)="markAsEdited()"
                        placeholder="부서"
                        class="edit-input"
                      />
                      <input
                        [(ngModel)]="subContact.phone"
                        (change)="markAsEdited()"
                        placeholder="전화번호"
                        class="edit-input"
                      />
                    </ng-container>
                    <ng-template #subContactDisplay>
                      <div class="info-row role">{{ subContact.role }}</div>
                      <div class="info-row name">{{ subContact.name }}</div>
                      <div class="info-row department">{{ subContact.department }}</div>
                      <div class="info-row phone">
                        <a [href]="'tel:' + subContact.phone">{{ subContact.phone }}</a>
                      </div>
                    </ng-template>
                  </div>
                </div>
                <button
                  *ngIf="isEditMode"
                  class="add-contact-btn"
                  (click)="addNewSubContact(regionIndex)"
                >
                  담당자 추가
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal {
      display: none;
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 1000;
      color: black;
      background-color: rgba(0, 0, 0, 0.5);
    }

    .modal.show {
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .modal-content {
      background-color: white;
      padding: 20px;
      border-radius: 8px;
      width: 90%;
      max-width: 1200px;
      max-height: 90vh;
      overflow-y: auto;
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      padding-bottom: 10px;
      border-bottom: 2px solid #eee;
    }

    .header-controls {
      display: flex;
      gap: 10px;
      align-items: center;
    }

    .region-contacts {
      margin-bottom: 30px;
      background-color: #f8f9fa;
      border-radius: 8px;
      padding: 15px;
    }

    .region-header {
      margin-bottom: 15px;
      padding-bottom: 10px;
      border-bottom: 1px solid #dee2e6;
    }

    .region-header h4 {
      margin: 0;
      color: #2b2d42;
      font-size: 1.2rem;
    }

    .region-title-edit {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .contact-grid {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
    }

    .main-contact {
      flex: 1;
      min-width: 300px;
    }

    .sub-contacts {
      flex: 2;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 15px;
      min-width: 300px;
    }

    .contact-card {
      width: 362px;
      background-color: white;
      border-radius: 8px;
      padding: 15px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      border: 1px solid #dee2e6;
    }

    .contact-card.primary {
      background-color: #f8f9fa;
      border: 2px solid #4a90e2;
    }

    .contact-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
      padding-bottom: 5px;
      border-bottom: 1px solid #eee;
    }

    .contact-role {
      font-weight: bold;
      color: #4a90e2;
    }

    .contact-info {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .info-row {
      padding: 5px 0;
    }

    .info-row.role {
      font-weight: 500;
      color: #4a4a4a;
    }

    .info-row.name {
      font-size: 1.1rem;
      font-weight: bold;
    }

    .info-row.department {
      color: #666;
      font-size: 0.9rem;
    }

    .info-row.phone a {
      color: #4a90e2;
      text-decoration: none;
      font-weight: 500;
    }

    .edit-input {
      padding: 8px;
      border: 1px solid #dee2e6;
      border-radius: 4px;
      font-size: 0.9rem;
      width: 100%;
    }

    button {
      padding: 6px 12px;
      border-radius: 4px;
      border: none;
      cursor: pointer;
      font-size: 0.9rem;
      transition: all 0.2s;
    }

    .edit-btn {
      background-color: #6c757d;
      color: white;
    }

    .save-btn {
      background-color: #28a745;
      color: white;
    }

    .cancel-btn {
      background-color: #6c757d;
      color: white;
    }

    .add-region-btn {
      background-color: #4a90e2;
      color: white;
    }

    .delete-btn {
      background-color: #dc3545;
      color: white;
      padding: 4px 8px;
      font-size: 0.8rem;
    }

    .add-contact-btn {
      width: 100%;
      padding: 10px;
      background-color: #6c757d;
      color: white;
      margin-top: 10px;
    }

    .close-button {
      cursor: pointer;
      font-size: 24px;
      color: #6c757d;
      margin-left: 15px;
    }

    button:hover {
      opacity: 0.9;
    }

    @media (max-width: 768px) {
      .contact-grid {
        flex-direction: column;
      }

      .main-contact,
      .sub-contacts {
        width: 100%;
      }
    }
  `]
})
export class EmergencyContactsComponent {
  isModalVisible = false;
  isEditMode = false;
  hasUnsavedChanges = false;
  emergencyContacts: EmergencyContact[] = [];
  backupContacts: EmergencyContact[] = [];

  constructor(private cdr: ChangeDetectorRef) {
    this.loadContacts();
  }

  loadContacts() {
    const savedContacts = localStorage.getItem('emergencyContacts');
    if (savedContacts) {
      this.emergencyContacts = JSON.parse(savedContacts);
    } else {
      // 초기 데이터 설정
      this.emergencyContacts = [
        {
          region: '충청북도 수자원 관리과',
          mainContact: {
            role: '주무관',
            name: '김도현',
            department: '하수도팀',
            phone: '043-999-99995'
          },
          subContacts: [
            {
              role: '주무관',
              name: '김도현',
              department: '하수도팀',
              phone: '043-999-99995'
            }
          ]
        }
      ];
    }
  }

  toggleEditMode() {
    this.isEditMode = true;
    // 편집 시작할 때 현재 데이터 백업
    this.backupContacts = JSON.parse(JSON.stringify(this.emergencyContacts));
  }

  cancelEdit() {
    if (this.hasUnsavedChanges) {
      if (confirm('변경사항이 있습니다. 편집을 취소하시겠습니까?')) {
        this.emergencyContacts = JSON.parse(JSON.stringify(this.backupContacts));
        this.isEditMode = false;
        this.hasUnsavedChanges = false;
      }
    } else {
      this.isEditMode = false;
    }
  }

  showStatsModal() {
    this.isModalVisible = true;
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
    this.isEditMode = false;
    // 저장 성공 시 현재 데이터를 새로운 백업으로 설정
    this.backupContacts = JSON.parse(JSON.stringify(this.emergencyContacts));
    alert('저장되었습니다.');
  }

  addNewRegion() {
    this.emergencyContacts.push({
      region: '',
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

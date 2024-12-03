// emergency-contacts.component.ts
import { Component, ChangeDetectorRef } from '@angular/core';

interface EmergencyContact {
  region: string;
  mainContact: {
    role: string;
    name: string;
    department: string;
    phone: string;
  };
  subContacts: {
    role: string;
    name: string;
    department: string;
    phone: string;
  }[];
}

@Component({
  selector: 'app-emergency-contacts',
  template: `
    <div class="modal" [class.show]="isModalVisible" (click)="closeModal($event)">
      <div class="modal-content" *ngIf="isModalVisible">
        <div class="modal-header">
          <h3>충청북도 상황대처 비상연락망</h3>
          <div class="header-controls">
            <span class="close-button" (click)="closeModal($event)">&times;</span>
          </div>
        </div>
        <div class="modal-body">
          <div class="region-contacts" *ngFor="let contact of emergencyContacts">
            <div class="region-header">
              <h4>{{ contact.region }}</h4>
            </div>
            <div class="contact-grid">
              <div class="main-contact">
                <div class="contact-card primary">
                  <div class="contact-role">{{ contact.mainContact.role }}</div>
                  <div class="contact-info">
                    <div class="name">{{ contact.mainContact.name }}</div>
                    <div class="department">{{ contact.mainContact.department }}</div>
                    <div class="phone">
                      <a [href]="'tel:' + contact.mainContact.phone">{{ contact.mainContact.phone }}</a>
                    </div>
                  </div>
                </div>
              </div>
              <div class="sub-contacts">
                <div class="contact-card" *ngFor="let subContact of contact.subContacts">
                  <div class="contact-role">{{ subContact.role }}</div>
                  <div class="contact-info">
                    <div class="name">{{ subContact.name }}</div>
                    <div class="department">{{ subContact.department }}</div>
                    <div class="phone">
                      <a [href]="'tel:' + subContact.phone">{{ subContact.phone }}</a>
                    </div>
                  </div>
                </div>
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

    .contact-role {
      font-weight: bold;
      color: #4a90e2;
      margin-bottom: 10px;
      padding-bottom: 5px;
      border-bottom: 1px solid #eee;
    }

    .contact-info {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .name {
      font-size: 1.1rem;
      font-weight: bold;
      color: #2b2d42;
    }

    .department {
      color: #6c757d;
      font-size: 0.9rem;
    }

    .phone {
      margin-top: 5px;
    }

    .phone a {
      color: #4a90e2;
      text-decoration: none;
      font-weight: bold;
    }

    .phone a:hover {
      text-decoration: underline;
    }

    .close-button {
      cursor: pointer;
      font-size: 24px;
      color: #6c757d;
    }

    .close-button:hover {
      color: #2b2d42;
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

  emergencyContacts: EmergencyContact[] = [
    {
      region: '충청북도 수자원 관리과',
      mainContact: {
        role: '주무관',
        name: '윤종진',
        department: '하수도팀',
        phone: '043-220-4095'
      },
      subContacts: [
        {
          role: '주무관',
          name: '윤종진',
          department: '하수도팀',
          phone: '043-220-4095'
        },
        {
          role: '주무관',
          name: '윤종진',
          department: '하수도팀',
          phone: '043-220-4095'
        },
        {
          role: '주무관',
          name: '윤종진',
          department: '하수도팀',
          phone: '043-220-4095'
        }
      ]
    },
    // {
    //   region: '충주시',
    //   mainContact: {
    //     role: '재난안전대책본부장',
    //     name: '장길산',
    //     department: '재난안전관리과',
    //     phone: '043-234-5678'
    //   },
    //   subContacts: [
    //     {
    //       role: '방재팀장',
    //       name: '최방재',
    //       department: '재난대응팀',
    //       phone: '043-234-5679'
    //     },
    //     {
    //       role: '구조팀장',
    //       name: '정구조',
    //       department: '긴급구조팀',
    //       phone: '043-234-5680'
    //     },
    //     {
    //       role: '통제팀장',
    //       name: '강통제',
    //       department: '현장통제팀',
    //       phone: '043-234-5681'
    //     }
    //   ]
    // },
    // {
    //   region: '제천시',
    //   mainContact: {
    //     role: '재난안전대책본부장',
    //     name: '임꺽정',
    //     department: '재난안전관리과',
    //     phone: '043-345-6789'
    //   },
    //   subContacts: [
    //     {
    //       role: '방재팀장',
    //       name: '윤방재',
    //       department: '재난대응팀',
    //       phone: '043-345-6790'
    //     },
    //     {
    //       role: '구조팀장',
    //       name: '조구조',
    //       department: '긴급구조팀',
    //       phone: '043-345-6791'
    //     },
    //     {
    //       role: '통제팀장',
    //       name: '한통제',
    //       department: '현장통제팀',
    //       phone: '043-345-6792'
    //     }
    //   ]
    // }
  ];

  constructor(private cdr: ChangeDetectorRef) {}

  showStatsModal() {
    this.isModalVisible = true;
    this.cdr.detectChanges();
  }

  closeModal(event: MouseEvent) {
    if (
      (event.target as HTMLElement).classList.contains('modal') ||
      (event.target as HTMLElement).classList.contains('close-button')
    ) {
      this.isModalVisible = false;
    }
  }
}

import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { GlobalEvtService } from '../../../../global-evt.service';

interface EmergencyContact {
  region: string;
  email: string;
  mainContact: {
    idx : string;
    role: string;
    name: string;
    department: string;
    mail: string;
    phone: string;
  };
  subContacts: {
    idx : string;
    role: string;
    name: string;
    department: string;
    mail: string;
    phone: string;
  }[];
}

@Component({
  selector: 'app-popup-emergency-contacts',
  templateUrl: './emergency-contacts.component.html',
  styleUrls: ['./emergency-contacts.component.css']
})
export class PopupEmergencyContactsComponent implements OnInit{
  isPopupVisible: boolean = false;
  emergencyContacts: EmergencyContact[] = [];
  isModalVisible = false;
  isEditMode = false;
  hasUnsavedChanges = false;
  backupContacts: EmergencyContact[] = [];
  
  // emergencyContacts: EmergencyContact[] = [
  //   {
  //     region: '충청북도 수자원 관리과',
  //     mainContact: {
  //       role: '주무관',
  //       name: '윤종진',
  //       department: '하수도팀',
  //       phone: '043-220-4095'
  //     },
  //     subContacts: [
  //       {
  //         role: '주무관',
  //         name: '윤종진',
  //         department: '하수도팀',
  //         phone: '043-220-4095'
  //       },
  //       {
  //         role: '주무관',
  //         name: '윤종진',
  //         department: '하수도팀',
  //         phone: '043-220-4095'
  //       },
  //       {
  //         role: '주무관',
  //         name: '윤종진',
  //         department: '하수도팀',
  //         phone: '043-220-4095'
  //       }
  //     ]
  //   },
  // ];

  constructor(
    private cdr: ChangeDetectorRef,
    public globalEvtSvc: GlobalEvtService) {}

  ngOnInit() {
    this.loadBaseContacts();
    this.globalEvtSvc.DeptNameEvt.subscribe((evt) => {
      this.isPopupVisible = false;
      

      
    });

    this.globalEvtSvc.menuEvt.subscribe((evt) => {
      if(evt == 'popupEmergencyContacts') {
        this.isPopupVisible = !this.isPopupVisible;
      }
      else {
        this.isPopupVisible = false;
      }
    })

    let checkInterval = setInterval(() => {
      this.checkStatus();
    }, 1000); // 1000ms = 1초
    
  }

  

  checkStatus() {
    let status = localStorage.getItem('status');
    if ( status === '1' ) {
      this.loadBaseContacts()
      // console.log("emg : " + this.emergencyContacts[0].mainContact);
      localStorage.setItem('status', '0');
    }

  }

  loadBaseContacts() {
    const savedContacts = localStorage.getItem('emergencyContacts');
    if (savedContacts) {
      this.emergencyContacts = JSON.parse(savedContacts);
    } else {
      // 초기 데이터 설정
      this.emergencyContacts = [
        {
          region: '충청북도 수자원 관리과',
          email: 'chungbukcb@gmail.com',
          mainContact: {
            idx : '1',
            role: '주무관',
            name: '윤종진',
            department: '하수도팀',
            mail: 'aaa@bbb.com',
            phone: '043-220-4095'
          },
          subContacts: [
            {
              idx : '3',
              role: '주무관',
              name: '윤종진',
              department: '하수도팀',
              mail: 'aaa@bbb.com',
              phone: '043-220-4095'
            },
            {
              idx : '4',
              role: '주무관',
              name: '윤종진',
              department: '하수도팀',
              mail: 'aaa@bbb.com',
              phone: '043-220-4095'
            },
            {
              idx : '5',
              role: '주무관',
              name: '윤종진',
              department: '하수도팀',
              mail: 'aaa@bbb.com',
              phone: '043-220-4095'
            }
          ]
        },
      ];
    }
  }

  saveChanges() {
    localStorage.setItem('emergencyContacts', JSON.stringify(this.emergencyContacts));
    this.hasUnsavedChanges = false;
    this.isModalVisible = false;
    // 저장 성공 시 현재 데이터를 새로운 백업으로 설정
    this.backupContacts = JSON.parse(JSON.stringify(this.emergencyContacts));
    alert('저장되었습니다.');
  }  

  showStatsPopup() {
    this.isPopupVisible = !this.isPopupVisible;
    this.cdr.detectChanges();
  }

  closePopup(event: MouseEvent) {
    if (
      (event.target as HTMLElement).classList.contains('close-button')
    ) {
      this.isPopupVisible = !this.isPopupVisible;
    }
  }
}

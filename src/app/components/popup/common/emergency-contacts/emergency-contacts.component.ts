import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { GlobalEvtService } from '../../../../global-evt.service';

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
  selector: 'app-popup-emergency-contacts',
  templateUrl: './emergency-contacts.component.html',
  styleUrls: ['./emergency-contacts.component.css']
})
export class PopupEmergencyContactsComponent implements OnInit{
  isPopupVisible: boolean = false;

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
  ];

  constructor(
    private cdr: ChangeDetectorRef,
    public globalEvtSvc: GlobalEvtService) {}

  ngOnInit() {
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

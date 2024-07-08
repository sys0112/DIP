import {Component, OnInit} from '@angular/core';
import {InfectionType, SettingsService} from '../settings.service';
import {MatBottomSheetRef} from '@angular/material/bottom-sheet';

@Component({
  selector: 'app-infection-setting',
  templateUrl: './infection-setting.component.html',
  styleUrls: ['./infection-setting.component.css']
})
export class InfectionSettingComponent implements OnInit {
  infectionTyeps: any;
  constructor(private settingsSvc: SettingsService, private bottomSheetRef: MatBottomSheetRef<InfectionSettingComponent>) {
    this.infectionTyeps = InfectionType;
  }

  ngOnInit(): void {
  }

  changeInfection(event: MouseEvent, type: number): void {
    this.bottomSheetRef.dismiss();
    this.settingsSvc.infectionType = type;
    this.settingsSvc.infectionTypeEvent.emit(type);
    event.preventDefault();
  }
}

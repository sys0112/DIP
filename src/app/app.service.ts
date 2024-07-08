import {Injectable, EventEmitter, Output} from '@angular/core';
import {MenuType} from "./app.component";

@Injectable({
  providedIn: 'root'
})
export class AppService {
  @Output()
  appMenuToggleEvent = new EventEmitter<MenuType>();
  @Output()
  appMenuChangeEvent = new EventEmitter<MenuType>();
  durationInfo = '2';

  constructor() { }

  addAppMenuToggle(openType: MenuType): void {
    this.appMenuToggleEvent.emit(openType);
  }
  addAppMenuChange(openType: MenuType): void {
    this.appMenuChangeEvent.emit(openType);
  }
}

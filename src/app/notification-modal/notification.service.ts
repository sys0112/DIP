import { EventEmitter, Injectable, Output } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  @Output()
  noti = new EventEmitter<any>();

  constructor() { }
}

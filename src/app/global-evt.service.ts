import { EventEmitter, Injectable, Output } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GlobalEvtService {

  constructor() { }
  @Output()
  menuEvt = new EventEmitter<string>();
  @Output()
  cctvEvt = new EventEmitter<string>();
  @Output()
  DeptNameEvt = new EventEmitter<string>();
}

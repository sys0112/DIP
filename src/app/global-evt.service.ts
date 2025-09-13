import { EventEmitter, Injectable, Output } from '@angular/core';
import { duration } from 'moment';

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
  @Output()
  sinkholePopupEvt = new EventEmitter<void>();
  @Output()
  landslidePopupEvt = new EventEmitter<void>();
  @Output()
  landslideRegionFocusEvt = new EventEmitter<string>();
}

export let analyzeFlood = {
  rainDuration  : 0,
  rainFall      : 0,
  selectedTime : '',
};




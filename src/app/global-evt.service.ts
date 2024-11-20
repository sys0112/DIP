import { EventEmitter, Injectable, Output } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GlobalEvtService {

  constructor() { }
  @Output()
  cctvEvt = new EventEmitter<void>();
}

import { Injectable } from '@angular/core';
import {CctvComponentData} from "../../interface/cctv.interface";
import {BehaviorSubject} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class DataShareService {

  cctvComponentData: any = new CctvComponentData(false);
  messageSource  = new BehaviorSubject(this.cctvComponentData);
  currentMessage = this.messageSource.asObservable();

  constructor() { }

  changeCctvComponentData(cctvComponentData: CctvComponentData) {
    this.messageSource.next(cctvComponentData);
  }
}

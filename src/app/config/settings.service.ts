import {EventEmitter, Injectable, Output, Pipe, PipeTransform} from '@angular/core';

export enum InfectionType{
  // 코로나
  COVID19,
  // 돼지열병
  ASFV,
  /*
   조류인플루엔자
  */
  AI,
  // 구제역,
  FMD,
  // 붉은불개미
  EGEN,
}

export enum InfectionKorType{
  // 코로나
  코로나,
  // 돼지열병
  돼지열병,
  /*
   조류인플루엔자
  */
  조류인플루엔자,
  // 구제역,
  구제역,
  // 붉은불개미
  붉은불개미,
}

export interface KeyVal {
  key: string;
  val: number;
}

@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  public infectionType: InfectionType = InfectionType.COVID19;

  @Output() infectionTypeEvent = new EventEmitter<number>();

  constructor() { }
}

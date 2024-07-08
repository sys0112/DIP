import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams, HttpParamsOptions} from "@angular/common/http";
import {Observable} from "rxjs";
import {CfgService} from "../config/cfg.service";
import {TaskData} from "./task-main/task-dialog.component";
import {AuthenticationService} from "../sign/authentication.service";

@Injectable({
  providedIn: 'root'
})
export class TaskHttpService {

  constructor(private httpClient: HttpClient, private autho: AuthenticationService) { }

  /**
   * Task Data를 추가합니다
   * @param coronaData
   */
  postTaskData(coronaData: TaskData): Observable<any> {
    const headers = this.autho.setAutoHeader();
    return this.httpClient.post(`${CfgService.IP_ADDRESS2}/taskAdd`, coronaData, {
      headers
    });
  }

  getAllTaskData(): Observable<Array<TaskData>> {
    const headers = this.autho.setAutoHeader();
    return this.httpClient.get<Array<TaskData>>(`${CfgService.IP_ADDRESS2}/tasklookup`,
      {
        headers
      }
      );
  }
}

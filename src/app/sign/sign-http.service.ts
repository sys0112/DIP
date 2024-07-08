import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {CfgService} from "../config/cfg.service";
import {Math} from "cesium";
import {AuthenticationService} from "./authentication.service";
import {User} from "./model/user";

export interface SignIn {
  key: string;
}

export interface SignUp {
  userName: string;
  uuid: string;
}

export interface UUID {
  key: string;
}

@Injectable({
  providedIn: 'root'
})
export class SignHttpService {

  constructor(private httpClient: HttpClient, private authSvc: AuthenticationService) { }

  /**
   * Http를 통하여 로그인을 합니다
   * @param signIn
   */
  signIn(signIn: SignIn): Observable<any> {
    return this.authSvc.login("", signIn.key);
  }

  /**
   * Http를 통하여 회원가입 합니다
   * @param signUp
   */
  signUp(signUp: SignUp): Observable<SignUp> {
    return this.httpClient.post<SignUp>(`${CfgService.IP_ADDRESS2}/join`, signUp);
  }

  genUUID(): Observable<UUID> {
    return this.httpClient.get<UUID>(`${CfgService.IP_ADDRESS2}/uuidIssued`);
  }
}

import {EventEmitter, Injectable, Output} from '@angular/core';
import {BehaviorSubject, Observable} from "rxjs";
import {User} from "./model/user";
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {CfgService} from "../config/cfg.service";
import {map} from "rxjs/operators";
import {MenuType} from "../app.component";
import {SignInComponent} from "./sign-in/sign-in.component";
import {MatLegacyDialog as MatDialog} from "@angular/material/legacy-dialog";
import {SnackbarService} from "../snackbar/snackbar.service";


@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private currentUserSubject?: BehaviorSubject<User | null>;
  public currentUser?: Observable<User | null>;

  constructor(private http: HttpClient) {
    const currentUserByLocal = localStorage.getItem('currentUser');
    if (currentUserByLocal === null) {
      this.currentUserSubject = new BehaviorSubject<User | null>(null);
    } else {
      this.currentUserSubject = new BehaviorSubject<User | null>({
        token: currentUserByLocal
      });
    }
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public currentUserValue(): User | null {
    if (this.currentUserSubject !== undefined) {
      return this.currentUserSubject.value;
    }
    return null;
  }

  login(username: string, password: string): Observable<User> {
    return this.http.post<any>(`${CfgService.IP_ADDRESS2}/login`, {
      uuid: password
    }).pipe(map(user => {
      if (user.key === 'notMatch') {
        throw Error("error Login");
      }
      localStorage.setItem(`currentUser`, user.key);
      if (this.currentUserSubject !== undefined) {
        this.currentUserSubject.next(user);
      }
      return user;
    }));
  }

  logout(): void {
    // remove user from local storage and set current user to null
    localStorage.removeItem('currentUser');
    if (this.currentUserSubject !== undefined) {
      this.currentUserSubject.next(null);
    }
  }

  setAutoHeader(): any {
    const currentUserByLocal = localStorage.getItem('currentUser');
    if (currentUserByLocal === undefined) {
      return;
    }
    const headers =  new HttpHeaders({
      'content-type': 'application/json',
      'X-AUTH-TOKEN': `${currentUserByLocal}`,
    });
    return headers;
  }
}


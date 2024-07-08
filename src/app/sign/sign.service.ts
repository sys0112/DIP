import { Injectable } from '@angular/core';
import {SignInComponent} from "./sign-in/sign-in.component";
import {MatLegacyDialog as MatDialog} from "@angular/material/legacy-dialog";
import {SnackbarService} from "../snackbar/snackbar.service";
import {AuthenticationService} from "./authentication.service";

@Injectable({
  providedIn: 'root'
})
export class SignService {

  constructor(private matDialog: MatDialog, private snackBarSvc: SnackbarService,
              private authSvc: AuthenticationService) { }

  /**
   * 로그인 모달 값을 활성합니다
   */
  openLoginModal(): void {
    const dialogRef = this.matDialog.open(SignInComponent, {
      width: '300px'
    });

    dialogRef.afterClosed().subscribe(req => {
      if (req === undefined) {
        return;
      }
      if (req === null) {
        this.snackBarSvc.openSnackBar("식별키를 다시 확인해주세요!");
        return;
      }
      this.snackBarSvc.openSnackBar("로그인 되었습니다");
    });
  }

  /**
   * is login check
   */
  isLoginModal(): boolean {
    const p = this.authSvc.currentUserValue();
    if (p === null) {
      this.snackBarSvc.openSnackBar("로그인 해주세요!", "바로가기").onAction().subscribe(() => {
        this.openLoginModal();
      });
      return false;
    }
    return true;
  }
}

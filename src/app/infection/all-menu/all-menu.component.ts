import { Component, OnInit } from '@angular/core';
import {AppService} from "../../app.service";
import {MatLegacyDialog as MatDialog} from "@angular/material/legacy-dialog";
import {SignInComponent} from "../../sign/sign-in/sign-in.component";
import {MenuType} from "../../app.component";
import {AuthenticationService} from "../../sign/authentication.service";
import {SnackbarService} from "../../snackbar/snackbar.service";
import {SignService} from "../../sign/sign.service";

@Component({
  selector: 'app-all-menu',
  templateUrl: './all-menu.component.html',
  styleUrls: ['./all-menu.component.css']
})
export class AllMenuComponent implements OnInit {

  constructor(private appSvc: AppService, private authSvc: AuthenticationService, private signSvc: SignService,
              private snackBarSvc: SnackbarService) { }
  sign = false;

  ngOnInit(): void {
    this.initUserStatus();
  }

  initUserStatus(): void {
    this.authSvc.currentUser?.subscribe( p => {
      if (p) {
        this.sign = true;
      } else {
        this.sign = false;
      }
    });
  }

  closeMenu(): void {
    this.appSvc.addAppMenuToggle(0);
  }

  signIn(): any {
    this.signSvc.openLoginModal();
  }

  changeMenu(menuType: MenuType): void {
    if(!this.signSvc.isLoginModal()) {
      return;
    }
    this.appSvc.addAppMenuChange(menuType);
  }

  signOut(): void {
    this.authSvc.logout();
    this.snackBarSvc.openSnackBar("로그아웃 되었습니다");
  }

  manageTask(): void {
    this.snackBarSvc.openSnackBar("추후 오픈 예정");
  }

  settings(): void {
    this.snackBarSvc.openSnackBar("추후 오픈 예정");
  }

  sendMessage(): void {
    this.snackBarSvc.openSnackBar("추후 오픈 예정");
  }

  help(): void {
    this.snackBarSvc.openSnackBar("추후 오픈 예정");
  }
}

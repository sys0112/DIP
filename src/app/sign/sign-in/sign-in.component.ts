import {Component, Input, OnInit} from '@angular/core';
import {MatLegacyDialog as MatDialog, MatLegacyDialogRef as MatDialogRef} from "@angular/material/legacy-dialog";
import {SignHttpService} from "../sign-http.service";
import {SignUpComponent} from "../sign-up/sign-up.component";

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.css']
})
export class SignInComponent implements OnInit {
  keyVal: any = "9de65038-47c5-4ff8-8a28-cc3eabdfbc2e";

  constructor(private matDialogRef: MatDialogRef<SignInComponent>, private matDialog: MatDialog,
              private signHttpSvc: SignHttpService) { }

  ngOnInit(): void {
  }

  close(): void {
    this.matDialogRef.close();
  }

  signIn(key: string): any {
    this.signHttpSvc.signIn({
      key
    }).subscribe( req => {
      this.matDialogRef.close();
    });
  }

  signUp(): any {
    const matDialogRef = this.matDialog.open(SignUpComponent, {
      width: '300px'
    });
    matDialogRef.afterClosed().subscribe( req => {
      if (req === null || req === undefined) {
        return;
      }
      this.keyVal = req;
    });
  }
}

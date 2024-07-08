import { Component, OnInit } from '@angular/core';
import {SignHttpService} from "../sign-http.service";
import {SnackbarService} from "../../snackbar/snackbar.service";
import {MatLegacyDialogRef as MatDialogRef} from "@angular/material/legacy-dialog";
import * as uuid from "uuid";

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})
export class SignUpComponent implements OnInit {
  keyVal: any = ``;

  constructor(private signSvc: SignHttpService, private snackBar: SnackbarService, private dialogRef: MatDialogRef<SignUpComponent>) { }

  ngOnInit(): void {
    this.signSvc.genUUID().subscribe(p => {
      this.keyVal = p.key;
    });
  }

  signUp(key: string): void {
    this.signSvc.signUp({
      userName: key,
      uuid: key,
    }).subscribe(p => {
      this.snackBar.openSnackBar("회원가입 되었습니다", "종료");
      this.dialogRef.close(key);
    });
  }

  close(): void {
    this.dialogRef.close();
  }
}

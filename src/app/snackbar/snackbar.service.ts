import { Injectable } from '@angular/core';
import {MatLegacySnackBar as MatSnackBar, MatLegacySnackBarRef as MatSnackBarRef, LegacyTextOnlySnackBar as TextOnlySnackBar} from "@angular/material/legacy-snack-bar";

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {
  private durationInSeconds = 5;

  constructor(private snackBar: MatSnackBar) { }

  openSnackBar(message: string, action?: string): MatSnackBarRef<TextOnlySnackBar> {
    return this.snackBar.open(message, action, {
      duration: 2000,
    });
  }

  confirmSnackBar(): void {
    this.snackBar.open("등록되었습니다.", "확인", {
      duration: 2000,
    });
  }

}

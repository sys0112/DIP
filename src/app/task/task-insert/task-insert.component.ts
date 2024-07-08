import {Component, Inject, OnInit} from '@angular/core';
import {MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA, MatLegacyDialogRef as MatDialogRef} from "@angular/material/legacy-dialog";
import {TaskData} from "../task-main/task-dialog.component";
import {TaskHttpService} from "../task-http.service";

@Component({
  selector: 'app-task-insert',
  templateUrl: './task-insert.component.html',
  styleUrls: ['./task-insert.component.css']
})
export class TaskInsertComponent implements OnInit {
  selectedValue: any;
  tasks: Array<TaskData> = new Array<TaskData>();

  constructor(
    public dialogRef: MatDialogRef<TaskInsertComponent>,
    @Inject(MAT_DIALOG_DATA) public data: TaskData,
    private taskHttpSvc: TaskHttpService) { }

  ngOnInit(): void {
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  addCoronaData(): void {

  }

  close(): any {
    this.dialogRef.close();
  }

  addTaskData(name: string): any {
    //
    this.taskHttpSvc.postTaskData({
      name,
      userId: 1
    }).subscribe(p => {
      console.log(p);
      this.dialogRef.close();
    });
  }
}

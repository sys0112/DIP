import {Component, Inject, OnInit} from '@angular/core';
import {MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA, MatLegacyDialog as MatDialog, MatLegacyDialogRef as MatDialogRef} from "@angular/material/legacy-dialog";
import {Task} from "protractor/built/taskScheduler";
import {TaskInsertComponent} from "../task-insert/task-insert.component";
import {TaskHttpService} from "../task-http.service";

export interface TaskData {
  id?: number;
  userId?: number;
  name: string;
}

@Component({
  selector: 'app-tesk',
  templateUrl: './task-dialog.component.html',
  styleUrls: ['./task-dialog.component.css']
})
export class TaskDialogComponent implements OnInit {
  selectedValue: any;
  tasks: Array<TaskData> = new Array<TaskData>();
  selectTaskVal: any;

  constructor(
    public dialogRef: MatDialogRef<TaskDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: TaskData, private matDialog: MatDialog,
    private taskHttpSvc: TaskHttpService) { }

  ngOnInit(): void {
    this.taskInit();
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  addCoronaData(): void {

  }

  close(): any {
    this.dialogRef.close();
  }

  addGeoData(taskId: number): any {
    // this.taskHttpSvc.postTaskData()
    this.dialogRef.close(taskId);
  }

  taskInit(): void {
    this.taskHttpSvc.getAllTaskData().subscribe(p => {
      this.tasks = p;
    });
  }

  setLastVal(): void {
    this.taskHttpSvc.getAllTaskData().subscribe(p => {
      this.tasks = p;
      this.selectTaskVal = this.tasks[this.tasks.length - 1].id;
    });
  }

  addTask(): void {
    const dialogRef = this.matDialog.open(TaskInsertComponent, {
      width: '300px'
    });

    dialogRef.afterClosed().subscribe(req => {
      this.setLastVal();
    });
  }
}

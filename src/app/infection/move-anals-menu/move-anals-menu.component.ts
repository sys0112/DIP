import { Component, OnInit } from '@angular/core';
import {TaskHttpService} from "../../task/task-http.service";
import {TaskData} from "../../task/task-main/task-dialog.component";
import {CoronaDangerInfo, CoronaHttpService} from "../corona-http.service";
import {CesiumDirective} from "../../cesium.directive";
import {ViewerService} from "../../viewer.service";
import {AppService} from "../../app.service";
import {LocaInfoService} from "../../corona-loca-info/loca-info.service";
import {forkJoin, Observable} from "rxjs";

@Component({
  selector: 'app-move-anals-menu',
  templateUrl: './move-anals-menu.component.html',
  styleUrls: ['./move-anals-menu.component.css']
})
export class MoveAnalsMenuComponent implements OnInit {
  tasksInfo: Array<TaskData> | undefined;

  constructor(private taskHttpSvc: TaskHttpService, private coronaHttpSvc: CoronaHttpService,
              private viewerSvc: ViewerService, private appSvc: AppService,
              private coronaLocaInfoSvc: LocaInfoService) { }

  ngOnInit(): void {
    this.taskInitSub();
  }

  closeMenu(): void {
    this.appSvc.addAppMenuToggle(0);
  }

  onScroll(): any {
    console.log('scrolled!!');
  }

  taskInitSub(): void {
    this.taskHttpSvc.getAllTaskData().subscribe(p => {
      this.tasksInfo = p;
    });
  }

  analsCorona(task: TaskData): void {
    const taskId = task.id;
    if (taskId === undefined){
      return;
    }
    this.coronaHttpSvc.getLocationsByTaskId(taskId).subscribe( p => {
      this.viewerSvc.emptyPLEntitiy();
      const rest: any = [];
      p.forEach( (pp) => {
        const addr = pp.routeAddr;
        const lon = pp.routeLon;
        const lat = pp.routeLat;
        const id = pp.routeId;
        if (addr === undefined || lon === undefined || lat === undefined || id === undefined) {
          return;
        }
        this.viewerSvc.createPointAndLabel(`${id}`, addr, lon, lat);
        this.viewerSvc.addEffectCircle(lon, lat);
        rest.push(this.coronaHttpSvc.getCoronaDangerCount(lon, lat));
      });
      // this.coronaLocaInfoSvc.addAreaInfoInit(p);
      const join = forkJoin<CoronaDangerInfo>(rest);
      join.subscribe(pp => {
        let listSum = 0;
        let aroundCountSum = 0;
        let liskSum = 0;
        for (const obj of pp) {
          listSum += obj.lisk;
          aroundCountSum += obj.aroundCount;
          liskSum += parseFloat(obj.danger.replace("점", ''));
        }
        const liskAvg = (liskSum / pp.length) || 0;
        this.coronaLocaInfoSvc.addLocaInfoWithDangerInfoShow(
          {
            aroundCount: aroundCountSum,
            lisk: liskAvg,
            danger: aroundCountSum + "점",
          },
          {
            addr: p.length + "곳에 대한 분석 결과",
            pl: task.name
          }
        )
      });
    });
  }
}

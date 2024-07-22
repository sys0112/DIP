import {Component, Input} from '@angular/core';
import {CesiumService} from "./service/cesium.service";

@Component({
  selector: 'app-cesium',
  templateUrl: './cesium.component.html',
  styleUrls: ['./cesium.component.css']
})
export class CesiumComponent {

  @Input() viewer: any;

  mainViewWidth = "100%";
  subViewWidth = "0%";

  constructor() { }

  openSubViewer() {
    this.mainViewWidth = "50%";
    this.subViewWidth = "50%";
  }

  closeSubViewer() {
    this.mainViewWidth = "100%";
    this.subViewWidth = "0%";
  }
}

import { Injectable } from '@angular/core';
import {Wind3D} from "./lib/wind3D";
declare const Cesium: any;

@Injectable({
  providedIn: 'root'
})
export class StreamLineService {

  wind3d: any = undefined;

  constructor() { }

  runStreamLine(viewer: any) {
    this.wind3d = new Wind3D(viewer);
  }

  destroyStreamLine() {
    this.wind3d = undefined;
  }
}

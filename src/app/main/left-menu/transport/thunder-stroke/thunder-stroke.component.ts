import {Component, OnInit} from '@angular/core';
import {ThunderStrokeService} from "./thunder-stroke.service";
import {LayoutCommonService} from "../../../common-service/layout-common.service";

@Component({
  selector: 'app-thunder-stroke',
  templateUrl: './thunder-stroke.component.html',
  styleUrls: ['./thunder-stroke.component.css']
})
export class ThunderStrokeComponent implements OnInit {

  constructor(private thunderStrokeService: ThunderStrokeService,
              private layoutCommonService: LayoutCommonService) { }

  ngOnInit(): void { }

  closeThunderStrokeComponent() {
    this.layoutCommonService.initMain();
  }
}

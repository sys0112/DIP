import {Component, OnInit} from '@angular/core';
import {TornadoService} from "./tornado.service";
import {LayoutCommonService} from "../../../common-service/layout-common.service";

@Component({
  selector: 'app-tornado',
  templateUrl: './tornado.component.html',
  styleUrls: ['./tornado.component.css']
})
export class TornadoComponent implements OnInit {

  constructor(private tornadoService: TornadoService,
              private layoutCommonService: LayoutCommonService) { }

  ngOnInit(): void { }

  closeTornadoComponent(){
    this.layoutCommonService.initMain();
  }
}

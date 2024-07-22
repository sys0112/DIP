import {Component, OnInit} from '@angular/core';
import {FreezingService} from "./freezing.service";
import {LayoutCommonService} from "../../../common-service/layout-common.service";

@Component({
  selector: 'app-freezing',
  templateUrl: './freezing.component.html',
  styleUrls: ['./freezing.component.css']
})
export class FreezingComponent implements OnInit {

  constructor(private freezingService: FreezingService,
              private layoutCommonService: LayoutCommonService) { }

  legendDanger = 'danger on';
  legendWarning = 'warning on';
  legendAttention = 'attention on';
  legendNoinfo = 'no-info on';

  ngOnInit(): void { }

  closeFreezingComponent() {
    this.layoutCommonService.initMain();
  }

}



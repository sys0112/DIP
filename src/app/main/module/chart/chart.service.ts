import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders,} from '@angular/common/http';
import {ChartDayConditionData, ChartDayData, ChartHourData} from "../../../interface/chart.interface";
import am4lang_ko_KR from "@amcharts/amcharts4/lang/ko_KR";
import am4themes_animated from "@amcharts/amcharts4/themes/animated";
import {environment} from "../../../../environments/environment";

import * as am4core from "@amcharts/amcharts4/core";
import * as am4charts from "@amcharts/amcharts4/charts";

@Injectable({
  providedIn: 'root'
})
export class ChartService {
  constructor(private httpClient: HttpClient) {
  }
}

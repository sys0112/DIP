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
  private chartDayDataUrl = `${environment.apiserver}`+'/asos';  // URL to web api
  private chartHourDataUrl = `${environment.apiserver}`+'/asosTime';  // URL to web api

  constructor(private httpClient: HttpClient) {
    am4core.useTheme(am4themes_animated);
  }

  async getChartDataByCondition(chartConditionData: ChartDayConditionData): Promise<any> {
    const options = {
      responseType: 'json' as const,
      headers: new HttpHeaders ({
        'Access-Control-Allow-Origin':'*'
      }),
      params: {startTime: chartConditionData.getStartTime(), endTime: chartConditionData.getEndTime()}
    };
    if( chartConditionData.dataType === 'day' )
      return await (this.httpClient.get<any>(this.chartDayDataUrl, options)).toPromise();
    else
      return await (this.httpClient.get<any>(this.chartHourDataUrl, options)).toPromise();
  }

  sortChartData(chartData: any, chartType: string, chartDataType: string) {
    let viewData: any[] = [];
    if( chartDataType === 'day') {
      let data: Array<ChartDayData> = chartData;
      data.forEach((value, index, array) => {
        if (chartType === 'freezing') viewData.push({"date": value.tm, "value1": 0});
        else if (chartType === 'temp') viewData.push({"date": value.tm, "value1": value.avgta});
        else if (chartType === 'wind') viewData.push({"date": value.tm, "value1": value.avgws, "value2": value.avgpa});
        else if (chartType === 'hum') viewData.push({"date": value.tm, "value1": value.avgrhm});
        else if (chartType === 'rain') viewData.push({"date": value.tm, "value1": value.sumrn, "value2": 0}); // 강설량 정보 없음
        else if (chartType === 'groundTemp') viewData.push({"date": value.tm, "value1": value.avgts, "value2": 0}); // 지면온도 정보 없음
      });
    }
    else {
      let data: Array<ChartHourData> = chartData;
      data.forEach((value, index, array) => {
        if(chartType === 'freezing') viewData.push({"date" : value.tm, "value1" : 0});
        else if(chartType === 'temp') viewData.push({"date" : value.tm, "value1" : value.ta});
        else if(chartType === 'wind') viewData.push({"date" : value.tm, "value1" : value.ws, "value2" : value.pa});
        else if(chartType === 'hum') viewData.push({"date" : value.tm, "value1" : value.hm});
        else if(chartType === 'rain') viewData.push({"date" : value.tm, "value1" : value.dsnw, "value2" : value.rn});
        else if(chartType === 'groundTemp') viewData.push({"date" : value.tm, "value1" : value.ts, "value2" : 0});
      });
    }
    return viewData;
  }

  // 결빙차트 생성
  chartFreezing(chartDivName: string, chartData: Array<ChartDayData>, chartDataType: string) {
    // Create chart instance
    const chart = am4core.create(chartDivName, am4charts.XYChart);
    chart.language.locale = am4lang_ko_KR;
    chart.data = this.sortChartData(chartData, 'freezing', chartDataType);

    // Set input format for the dates
    chart.dateFormatter.inputDateFormat = "yyyy-MM-dd kk:mm";

    // Create axes
    // x, y 데이터 값
    let dateAxis = chart.xAxes.push(new am4charts.DateAxis());
    // dateAxis.dateFormatter.dateFormat = "yy/MM/dt";
    dateAxis.dateFormats.setKey("day", "MMMM dt");
    dateAxis.periodChangeDateFormats.setKey("day", "MMMM dt");
    let valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
    // valueAxis.calculateTotals = true;

    // Create series
    // 다중 값 데이터 요소로 구성된 유사하고 논리적으로 그룹화된 데이터 포인트의 모음을 의미
    let series = chart.series.push(new am4charts.LineSeries());
    series.dataFields.dateX = "date";
    series.dataFields.valueY = "value1";
    series.strokeWidth = 2; // 선 두께

    // Drop-shaped tooltips
    // 툴팁 박스 설정
    series.tooltipText = "[bold]{valueY} °C"
    // @ts-ignore
    series.tooltip.background.cornerRadius = 20;
    // @ts-ignore
    series.tooltip.background.fillOpacity = 0.5;
    // @ts-ignore
    series.tooltip.pointerOrientation = "vertical";
    // @ts-ignore
    series.tooltip.label.minWidth = 40;
    // @ts-ignore
    series.tooltip.label.minHeight = 40;
    // @ts-ignore
    series.tooltip.label.textAlign = "middle";
    // @ts-ignore
    series.tooltip.label.textValign = "middle";

    // Make a panning cursor
    // 커서 설정
    chart.cursor = new am4charts.XYCursor();
    // chart.cursor.behavior = "panXY";
    chart.cursor.xAxis = dateAxis;
    // chart.cursor.snapToSeries = series;
  }


  // 습도차트 생성
  chartHum(chartDivName: string, chartData: Array<ChartDayData>, chartDataType: string) {
    // Create chart instance
    const chart = am4core.create(chartDivName, am4charts.XYChart);
    chart.language.locale = am4lang_ko_KR;
    chart.data = this.sortChartData(chartData, 'hum', chartDataType);

    // Set input format for the dates
    chart.dateFormatter.inputDateFormat = "yyyy-MM-dd kk:mm";

    // Create axes
    // x, y 데이터 값
    let dateAxis = chart.xAxes.push(new am4charts.DateAxis());
    // dateAxis.dateFormatter.dateFormat = "yy/MM/dt";
    dateAxis.dateFormats.setKey("day", "MMMM dt");
    dateAxis.periodChangeDateFormats.setKey("day", "MMMM dt");
    let valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
    // valueAxis.calculateTotals = true;

    // Create series
    // 다중 값 데이터 요소로 구성된 유사하고 논리적으로 그룹화된 데이터 포인트의 모음을 의미
    let series = chart.series.push(new am4charts.LineSeries());
    series.dataFields.dateX = "date";
    series.dataFields.valueY = "value1";
    series.strokeWidth = 2; // 선 두께

    // Drop-shaped tooltips
    // 툴팁 박스 설정
    series.tooltipText = "[bold]{valueY} °C"
    // @ts-ignore
    series.tooltip.background.cornerRadius = 20;
    // @ts-ignore
    series.tooltip.background.fillOpacity = 0.5;
    // @ts-ignore
    series.tooltip.pointerOrientation = "vertical";
    // @ts-ignore
    series.tooltip.label.minWidth = 40;
    // @ts-ignore
    series.tooltip.label.minHeight = 40;
    // @ts-ignore
    series.tooltip.label.textAlign = "middle";
    // @ts-ignore
    series.tooltip.label.textValign = "middle";

    // Make a panning cursor
    // 커서 설정
    chart.cursor = new am4charts.XYCursor();
    // chart.cursor.behavior = "panXY";
    chart.cursor.xAxis = dateAxis;
    // chart.cursor.snapToSeries = series;
  }

  // 기온 차트 생성
  chartTemp(chartDivName: string, chartData: Array<ChartDayData>, chartDataType: string) {
    // Create chart instance
    const chart = am4core.create(chartDivName, am4charts.XYChart);
    chart.language.locale = am4lang_ko_KR;
    chart.data = this.sortChartData(chartData, 'temp', chartDataType);
    // Set input format for the dates
    chart.dateFormatter.inputDateFormat = "yyyy-MM-dd kk:mm";

    // Create axes
    // x, y 데이터 값
    let dateAxis = chart.xAxes.push(new am4charts.DateAxis());
    // dateAxis.dateFormatter.dateFormat = "yy/MM/dt";
    dateAxis.dateFormats.setKey("day", "MMMM dt");
    dateAxis.periodChangeDateFormats.setKey("day", "MMMM dt");

    let valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
    // valueAxis.calculateTotals = true;
    // Create series
    // 다중 값 데이터 요소로 구성된 유사하고 논리적으로 그룹화된 데이터 포인트의 모음을 의미
    let series = chart.series.push(new am4charts.LineSeries());
    series.dataFields.dateX = "date";
    series.dataFields.valueY = "value1";
    series.strokeWidth = 2; // 선 두께

    // Drop-shaped tooltips
    // 툴팁 박스 설정
    series.tooltipText = "[bold]{valueY} °C"
    // @ts-ignore
    series.tooltip.background.cornerRadius = 20;
    // @ts-ignore
    series.tooltip.background.fillOpacity = 0.5;
    // @ts-ignore
    series.tooltip.pointerOrientation = "vertical";
    // @ts-ignore
    series.tooltip.label.minWidth = 40;
    // @ts-ignore
    series.tooltip.label.minHeight = 40;
    // @ts-ignore
    series.tooltip.label.textAlign = "middle";
    // @ts-ignore
    series.tooltip.label.textValign = "middle";

    // Make a panning cursor
    // 커서 설정
    chart.cursor = new am4charts.XYCursor();
    // chart.cursor.behavior = "panXY";
    chart.cursor.xAxis = dateAxis;
    // chart.cursor.snapToSeries = series;
  }

  // 풍속/기압
  chartWind(chartDivName: string, chartData: Array<ChartDayData>, chartDataType: string) {
    // Create chart instance
    let chart = am4core.create(chartDivName, am4charts.XYChart);
    chart.language.locale = am4lang_ko_KR;
    chart.data = this.sortChartData(chartData, 'wind', chartDataType);
    chart.dateFormatter.inputDateFormat = "yyyy-MM-dd kk:mm";

// Create axes
    let dateAxis = chart.xAxes.push(new am4charts.DateAxis());
    // dateAxis.dateFormatter.dateFormat = "yy/MM/dt";
    dateAxis.dateFormats.setKey("day", "MMMM dt");
    dateAxis.periodChangeDateFormats.setKey("day", "MMMM dt");
    // dateAxis.renderer.grid.template.location = 0;
    // dateAxis.renderer.minGridDistance = 50; //
    // dateAxis.renderer.grid.template.disabled = true;
    // dateAxis.renderer.fullWidthTooltip = true;

    let value1Axis = chart.yAxes.push(new am4charts.ValueAxis());
    let value2Axis = chart.yAxes.push(new am4charts.ValueAxis());
    value2Axis.renderer.opposite = true;
    value2Axis.syncWithAxis = value1Axis;

    let value1Series = chart.series.push(new am4charts.LineSeries());
    value1Series.dataFields.dateX = "date";
    value1Series.dataFields.valueY = "value1";
    value1Series.strokeWidth = 2; // 선 두께
    value1Series.yAxis = value1Axis;
    value1Series.tooltipText = "{valueY} m/s";

    let value2Series = chart.series.push(new am4charts.ColumnSeries());
    value2Series.dataFields.dateX = "date";
    value2Series.dataFields.valueY = "value2";
    value2Series.yAxis = value2Axis;
    value2Series.tooltipText = "{valueY} hPa";
    value2Series.fillOpacity = 0.5;
    value2Series.strokeWidth = 0;

    // distanceSeries.tooltipText = "{valueY} miles";
    // distanceSeries.name = "Distance";
    // value2Series.columns.template.fillOpacity = 0.7;
    // value2Series.columns.template.propertyFields.strokeDasharray = "dashLength";
    // value2Series.columns.template.propertyFields.fillOpacity = "alpha";
    // value2Series.showOnInit = true;

// Create series
//     let series = chart.series.push(new am4charts.LineSeries());
//     series.dataFields.valueY = "value1";
//     series.dataFields.dateX = "date";
//     series.strokeWidth = 2;
//     series.minBulletDistance = 10;
//     //series.tooltipText = "[bold]{date.formatDate()}:[/] {value1}\n[bold]{previousDate.formatDate()}:[/] {value2}";
//     series.tooltipText = "[bold]{date.formatDate()}[/]\n풍속: {value1} \n기압: {value2}";
//     // @ts-ignore
//     series.tooltip.pointerOrientation = "vertical";
//
// // Create series
//     let series2 = chart.series.push(new am4charts.LineSeries());
//     series2.dataFields.valueY = "value2";
//     series2.dataFields.dateX = "date";
//     series2.strokeWidth = 2;
//     series2.strokeDasharray = "3,4";
//     series2.stroke = series.stroke;
//
// // Add cursor
//     chart.cursor = new am4charts.XYCursor();
//     chart.cursor.xAxis = dateAxis;
    chart.cursor = new am4charts.XYCursor();
    chart.cursor.fullWidthLineX = true;
    chart.cursor.xAxis = dateAxis;
    chart.cursor.lineX.strokeOpacity = 0;
    chart.cursor.lineX.fill = am4core.color("#000");
    chart.cursor.lineX.fillOpacity = 0.1;
  }

  // 강설/강우
  chartRain(chartDivName: string, chartData: Array<ChartDayData>, chartDataType: string) {
    // Create chart instance
    let chart = am4core.create(chartDivName, am4charts.XYChart);
    chart.language.locale = am4lang_ko_KR;
    chart.data = this.sortChartData(chartData, 'rain', chartDataType);

    // Set input format for the dates
    chart.dateFormatter.inputDateFormat = "yyyy-MM-dd kk:mm";

// Create axes
    let dateAxis = chart.xAxes.push(new am4charts.DateAxis());
    dateAxis.renderer.minGridDistance = 50;
    // dateAxis.dateFormatter.dateFormat = "yy/MM/dt";
    dateAxis.dateFormats.setKey("day", "MMMM dt");
    dateAxis.periodChangeDateFormats.setKey("day", "MMMM dt");

    let valueAxis = chart.yAxes.push(new am4charts.ValueAxis());

// Create series
    let series = chart.series.push(new am4charts.LineSeries());
    series.dataFields.valueY = "value1";
    series.dataFields.dateX = "date";
    series.strokeWidth = 2;
    series.minBulletDistance = 10;
    //series.tooltipText = "[bold]{date.formatDate()}:[/] {value1}\n[bold]{previousDate.formatDate()}:[/] {value2}";
    series.tooltipText = "[bold]{date.formatDate()}[/]\n강설: {value1} \n강우: {value2}";
    // @ts-ignore
    series.tooltip.pointerOrientation = "vertical";

// Create series
    let series2 = chart.series.push(new am4charts.LineSeries());
    series2.dataFields.valueY = "value2";
    series2.dataFields.dateX = "date";
    series2.strokeWidth = 2;
    series2.strokeDasharray = "3,4";
    series2.stroke = series.stroke;

// Add cursor
    chart.cursor = new am4charts.XYCursor();
    chart.cursor.xAxis = dateAxis;
  }

  // 노면온도
  chartgroundTemp(chartDivName: string, chartData: Array<ChartDayData>, chartDataType: string) {
    // Create chart instance
    let chart = am4core.create(chartDivName, am4charts.XYChart);
    chart.language.locale = am4lang_ko_KR;
    chart.data = this.sortChartData(chartData, 'groundTemp', chartDataType);
    // Set input format for the dates
    chart.dateFormatter.inputDateFormat = "yyyy-MM-dd kk:mm";

// Create axes
    let dateAxis = chart.xAxes.push(new am4charts.DateAxis());
    let valueAxis = chart.yAxes.push(new am4charts.ValueAxis());

    // dateAxis.dateFormatter.dateFormat = "yy/MM/dt";
    dateAxis.dateFormats.setKey("day", "MMMM dt");
    dateAxis.periodChangeDateFormats.setKey("day", "MMMM dt");

// Create series
    let series = chart.series.push(new am4charts.LineSeries());
    series.dataFields.valueY = "value1";
    series.dataFields.dateX = "date";
    series.tooltipText = "{value}"
    series.strokeWidth = 2;
    series.minBulletDistance = 15;

// Drop-shaped tooltips
    // @ts-ignore
    series.tooltip.background.cornerRadius = 20;
    // @ts-ignore
    series.tooltip.background.strokeOpacity = 0;
    // @ts-ignore
    series.tooltip.pointerOrientation = "vertical";
    // @ts-ignore
    series.tooltip.label.minWidth = 40;
    // @ts-ignore
    series.tooltip.label.minHeight = 40;
    // @ts-ignore
    series.tooltip.label.textAlign = "middle";
    // @ts-ignore
    series.tooltip.label.textValign = "middle";

// Make bullets grow on hover
    let bullet = series.bullets.push(new am4charts.CircleBullet());
    bullet.circle.strokeWidth = 2;
    bullet.circle.radius = 4;
    bullet.circle.fill = am4core.color("#fff");

    let bullethover = bullet.states.create("hover");
    bullethover.properties.scale = 1.3;

// Make a panning cursor
    chart.cursor = new am4charts.XYCursor();
    chart.cursor.behavior = "panXY";
    chart.cursor.xAxis = dateAxis;
    chart.cursor.snapToSeries = series;

// Create vertical scrollbar and place it before the value axis
//     chart.scrollbarY = new am4core.Scrollbar();
//     chart.scrollbarY.parent = chart.leftAxesContainer;
//     chart.scrollbarY.toBack();

// Create a horizontal scrollbar with previe and place it underneath the date axis
//     chart.scrollbarX = new am4charts.XYChartScrollbar();
//     // @ts-ignore
//     chart.scrollbarX.series.push(series);
//     chart.scrollbarX.parent = chart.bottomAxesContainer;

    dateAxis.start = 0.79;
    dateAxis.keepSelection = true;
  }

}

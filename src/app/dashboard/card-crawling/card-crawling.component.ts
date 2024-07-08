import {AfterViewInit, Component, Input, OnInit} from '@angular/core';
import * as am4core from "@amcharts/amcharts4/core";
import * as am4charts from "@amcharts/amcharts4/charts";
import am4themes_animated from "@amcharts/amcharts4/themes/animated";

am4core.useTheme(am4themes_animated);

enum CradCrawlineColorTemplate {
  "#F64E60",
  "#FFA800",
  "#3699FF",
  "#1BC5BD",
}

@Component({
  selector: 'app-card-crawling',
  templateUrl: './card-crawling.component.html',
  styleUrls: ['./card-crawling.component.css']
})
export class CardCrawlingComponent implements OnInit, AfterViewInit {
  @Input()
  divName: any = "";
  @Input()
  dataSize: any = 15000;
  @Input()
  dataName: any = 'Sample';
  @Input()
  colorType = 1;
  matIconStyle: any = {
    backgroundColor: CradCrawlineColorTemplate[this.colorType]
  };
  constructor() { }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    this.run();
    this.matIconStyle = {
      backgroundColor: CradCrawlineColorTemplate[this.colorType]
    };
  }

  run(): void {
    const container = this.initChart();
    const colorSet = CradCrawlineColorTemplate[this.colorType];
    this.createLine(container, "", [
      { "date": new Date(2018, 0, 1, 8, 0, 0), "value": 57 },
      { "date": new Date(2018, 0, 1, 9, 0, 0), "value": 27 },
      { "date": new Date(2018, 0, 1, 10, 0, 0), "value": 24 },
      { "date": new Date(2018, 0, 1, 11, 0, 0), "value": 59 },
      { "date": new Date(2018, 0, 1, 12, 0, 0), "value": 33 },
      { "date": new Date(2018, 0, 1, 13, 0, 0), "value": 46 },
      { "date": new Date(2018, 0, 1, 14, 0, 0), "value": 20 },
      { "date": new Date(2018, 0, 1, 15, 0, 0), "value": 42 },
      { "date": new Date(2018, 0, 1, 16, 0, 0), "value": 59, "opacity": 1}
    ], colorSet);
  }

  initChart(): object {
    const container = am4core.create(this.divName, am4core.Container);
    container.layout = "grid";
    container.fixedWidthGrid = false;
    container.width = am4core.percent(100);
    container.height = am4core.percent(100);
    return container;
  }

  createLine(container: any, title: any, data: any, color: any): void {
    const chart = container.createChild(am4charts.XYChart);
    chart.width = am4core.percent(100);
    chart.height = am4core.percent(80);
    chart.marginTop = am4core.percent(30);
    chart.data = data;

    chart.padding(20, 5, 2, 5);

    const dateAxis = chart.xAxes.push(new am4charts.DateAxis());
    dateAxis.renderer.grid.template.disabled = true;
    dateAxis.renderer.labels.template.disabled = true;
    dateAxis.startLocation = 0.5;
    dateAxis.endLocation = 0.8;
    dateAxis.cursorTooltipEnabled = false;

    const valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
    valueAxis.min = 0;
    valueAxis.renderer.grid.template.disabled = true;
    valueAxis.renderer.baseGrid.disabled = true;
    valueAxis.renderer.labels.template.disabled = true;
    valueAxis.cursorTooltipEnabled = false;

    chart.cursor = new am4charts.XYCursor();
    chart.cursor.lineY.disabled = true;
    chart.cursor.behavior = "none";

    const series = chart.series.push(new am4charts.LineSeries());
    series.tooltipText = "{date}: [bold]{value}";
    series.dataFields.dateX = "date";
    series.dataFields.valueY = "value";
    series.tensionX = 0.8;
    series.strokeWidth = 4;
    series.stroke = color;

    // render data points as bullets
    const bullet = series.bullets.push(new am4charts.CircleBullet());
    bullet.circle.opacity = 0;
    bullet.circle.fill = color;
    bullet.circle.propertyFields.opacity = "opacity";
    bullet.circle.radius = 3;

    return chart;
  }

}

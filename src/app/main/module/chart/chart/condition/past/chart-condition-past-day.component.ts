import {AfterViewChecked, Component, EventEmitter, OnInit, Output} from '@angular/core';
import {ChartDayConditionData} from "../../../../../../interface/chart.interface";
import {ChartConditionService} from "../chart-condition.service";
import {ChartService} from "../../../chart.service";

declare const $:any;

@Component({
  selector: 'app-chart-condition-past-day',
  templateUrl: './chart-condition-past-day.component.html',
  styleUrls: ['./chart-condition-past-day.component.css']
})
export class ChartConditionPastDayComponent implements OnInit, AfterViewChecked  {

  @Output() requestChartData = new EventEmitter<any>();

  chartConditionData: ChartDayConditionData;
  chartData: any;

  constructor(private chartService: ChartService,
              private chartConditionService: ChartConditionService) {
    this.chartConditionData = chartConditionService.getPastDayCondition('2022', '2022', '08','08','21','21');
  }

  ngOnInit(): void { }

  ngAfterViewChecked(): void {
    // 결빙범례 날짜선택
    $(() => {
      $( "#day-picker-left" ).datepicker({
        dayNamesMin : ['일','월','화','수','목','금','토'],
        monthNames : ['1월','2월','3월','4월','5월','6월','7월','8월','9월','10월','11월','12월'],
        dateFormat : "yy-MM-DD",
        showOtherMonths: true,
        //comment the beforeShow handler if you want to see the ugly overlay
        beforeShow: () => { setTimeout(() =>{ $('.ui-datepicker').css({'z-index': 10000});}, 0); },
        onSelect: async (selectedDate: any) => { await this.selectStartDay(selectedDate); }
      });

      $( "#day-picker-right" ).datepicker({
        dayNamesMin : ['일','월','화','수','목','금','토'],
        monthNames : ['1월','2월','3월','4월','5월','6월','7월','8월','9월','10월','11월','12월'],
        dateFormat : "yy-MM-DD",
        showOtherMonths: true,
        //comment the beforeShow handler if you want to see the ugly overlay
        beforeShow: () => { setTimeout(() => {
            $('.ui-datepicker').css({
              'z-index': 10000,
              'left': $('.ui-datepicker').offset().left - 29
            }); }, 0);
        },
        onSelect: async (selectedDate: string) => { await this.selectEndDay(selectedDate); }
      });
    });
  }

  async selectStartDay(date: string){
    const [year, month, day] = date.split('-');
    this.chartConditionData.startYear = year;
    this.chartConditionData.startMonth = month;
    this.chartConditionData.startDay = day;
    await this.requestChartDataAndEmit();
  }

  async selectEndDay(date: string){
    const [year, month, day] = date.split('-');
    this.chartConditionData.endYear = year;
    this.chartConditionData.endMonth = month;
    this.chartConditionData.endDay = day;
    await this.requestChartDataAndEmit();
  }

  async requestChartDataAndEmit() {
    this.chartData = await this.chartService.getChartDataByCondition(this.chartConditionData);
    this.requestChartData.emit(this.chartData);
  }

}

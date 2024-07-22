import { AfterViewInit, Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-gender-chart',
  templateUrl: './gender-chart.component.html',
  styleUrls: ['./gender-chart.component.css']
})
export class GenderChartComponent implements AfterViewInit{
  selectedAge: number = 0;
  selectedMonth: number = 0;
  @Output()
  outputResult = new EventEmitter<any>();
  constructor () {
  }
  ngAfterViewInit(): void {
  }
  genderChart =
    [[1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 1, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1],
      [1, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 1, 0, 1, 1, 0, 1, 1, 1, 1],
      [0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 1],
      [0, 1, 0, 0, 1, 0, 0, 1, 1, 1, 1, 1],
      [1, 0, 0, 1, 1, 0, 1, 0, 0, 0, 0, 0],
      [0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 1],
      [1, 0, 1, 0, 1, 1, 0, 0, 0, 0, 1, 0],
      [0, 1, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1],
      [1, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1],
      [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
      [0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
      [0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
      [1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0],
      [0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0],
      [0, 0, 1, 0, 1, 1, 1, 0, 1, 1, 0, 0],
      [1, 0, 0, 1, 0, 1, 1, 1, 0, 0, 0, 0],
      [0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0],
      [1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1],
      [0, 1, 0, 0, 0, 1, 1, 0, 1, 0, 1, 1],
      [1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1],
      [0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0],
      [1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1],
      [0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0],
      [0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 1],
      [1, 0, 0, 1, 1, 1, 0, 1, 0, 1, 0, 0]];

  // 여성의 나이 라벨 배열 생성
  ageLabels: number[] = [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50];

  // 임신한 월 라벨 배열 생성
  pregnancyMonthLabels: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  // 선택된 나이와 월을 설정하는 함수
  @Input()
  title: string = '';
  @Input()
  public setSelected(age: number, month: number) {
    this.selectedAge = age;
    this.selectedMonth = month;
    this.outputResult.emit()
  }
}

import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnInit,
  Output
} from '@angular/core';
import * as moment from 'moment';
import { ChevronType } from '../../vector/chevron-icon/chevron-icon.component';

@Component({
  selector: 'app-date-picker',
  templateUrl: './date-picker.component.html',
  styleUrls: ['./date-picker.component.css']
})
export class DatePickerComponent implements OnInit {
  // Detect clicks on the document
  @Input()
  dateLabel: string = 'Select Date';
  @Output()
  dateEvt = new EventEmitter<any>();
  MONTH_NAMES_EN = [
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    '10',
    '11',
    '12'
  ];
  DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  years: number[] = [];
  showDatepicker = false;
  datepickerValue!: string;
  month!: number; // !: mean promis it will not be null, and it will definitely be assigned
  year!: number;
  no_of_days = [] as number[];
  blankdays = [] as number[];
  showYearDropdown = false;
  @Input()
  yearType: number = 0;

  toggleYearDropdown() {
    this.showYearDropdown = !this.showYearDropdown;
  }

  constructor( private elementRef: ElementRef, private cdr: ChangeDetectorRef) {

  }

  ngOnInit(): void {
    this.initDate();
    this.getNoOfDays();
    this.createYear(this.yearType);
  }

  initDate() {
    let today = moment();
    this.month = today.month();
    this.year = today.year();

    this.datepickerValue = today.format('YYYY-MM-DD');;
  }

  isToday(date: any) {
    const today = new Date();
    const d = new Date(this.year, this.month, date);
    return today.toDateString() === d.toDateString();
  }

  getDateValue(date: any) {
    let selectedDate = moment([this.year, this.month, date]);
    this.datepickerValue = selectedDate.format('YYYY-MM-DD');; // toDate()를 사용하여 Date 객체로 변환
    this.showDatepicker = false;
    this.dateEvt.emit(selectedDate.format('YYYY-MM-DD'))
  }

  getNoOfDays() {
    const daysInMonth = new Date(this.year, this.month + 1, 0).getDate();

    // find where to start calendar day of week
    let dayOfWeek = new Date(this.year, this.month).getDay();
    let blankdaysArray = [];
    for (var i = 1; i <= dayOfWeek; i++) {
      blankdaysArray.push(i);
    }

    let daysArray = [];
    for (var i = 1; i <= daysInMonth; i++) {
      daysArray.push(i);
    }

    this.blankdays = blankdaysArray;
    this.no_of_days = daysArray;
  }

  trackByIdentity = (index: number, item: any) => item;
  decrementMonth() {
    if (this.month === 0) {
      // 현재가 1월이면 이전 년도로 이동
      this.month = 11;
      this.year -= 1;
    } else {
      // 그 외의 경우에는 이전 월로 이동
      this.month -= 1;
    }
    this.getNoOfDays();
  }

  incrementMonth() {
    if (this.month === 11) {
      // 현재가 12월이면 다음 년도로 이동
      this.month = 0;
      this.year += 1;
    } else {
      // 그 외의 경우에는 다음 월로 이동
      this.month += 1;
    }
    this.getNoOfDays();
  }

  selectYear(year: number) {
    this.year = year;
    this.showYearDropdown = true;
    this.getNoOfDays();
  }

  createYear(yearType: number) {
    // 예를 들어, 10년 동안의 년도를 표시하려면 현재 년도 주변의 5년을 표시합니다.
    const currentYear = moment().year();
    const years = [];
    for (let i = currentYear - 45; i <= currentYear + 1; i++) {
      years.push(i);
    }
    if(yearType === 1) {
      // sort desc
      this.years = years.sort((a, b) => b - a);
    } else {
      // sort asc
      this.years = years.sort((a, b) => a - b);
    }
    // this.cdr.detectChanges();
  }

  @HostListener('document:click', ['$event'])
  handleClickOutside(event: Event) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      // Click occurred outside the component, close it
      this.showDatepicker = false;
    }
  }

  protected readonly ChevronType = ChevronType;
}

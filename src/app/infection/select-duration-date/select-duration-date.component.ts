import {Component, Injectable, OnInit} from '@angular/core';
import {UntypedFormControl, UntypedFormGroup} from '@angular/forms';
import * as Moment from "moment";
import {DateRange, MAT_DATE_RANGE_SELECTION_STRATEGY, MatDateRangeSelectionStrategy} from '@angular/material/datepicker';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE, MatDateFormats, NativeDateAdapter} from '@angular/material/core';
import { MomentDateAdapter } from '@angular/material-moment-adapter';




@Injectable()
export class FiveDayRangeSelectionStrategy<D> implements MatDateRangeSelectionStrategy<D> {
  constructor(private dateAdapter: DateAdapter<D>) {}

  selectionFinished(date: D | null): DateRange<D> {
    return this._createFiveDayRange(date);
  }

  createPreview(activeDate: D | null): DateRange<D> {
    return this._createFiveDayRange(activeDate);
  }

  private _createFiveDayRange(date: D | null): DateRange<D> {
    if (date) {
      const start = this.dateAdapter.addCalendarMonths(date, -1);
      return new DateRange<D>(start, date);
    }

    return new DateRange<D>(null, null);
  }
}
export const MY_FORMATS = {
  parse: {
    dateInput: 'LL'
  },
  display: {
    dateInput: 'YYYY-MM-DD',
    monthYearLabel: 'YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'YYYY'
  }
};

@Injectable({
  providedIn: 'root'
})
@Component({
  selector: 'app-select-duration-date',
  templateUrl: './select-duration-date.component.html',
  styleUrls: ['./select-duration-date.component.css'],
  providers: [
    {
    provide: MAT_DATE_RANGE_SELECTION_STRATEGY,
    useClass: FiveDayRangeSelectionStrategy
    },
    { provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE] },
    { provide: MAT_DATE_FORMATS, useValue: MY_FORMATS }
  ]
})
export class SelectDurationDateComponent implements OnInit {
  campaignOne: UntypedFormGroup;
  startDt: any;
  endDt: any;

  constructor() {
    const agoMonth = new Date();
    let p = Moment(agoMonth);
    p = p.add(-1, 'months');

    this.campaignOne = new UntypedFormGroup({
      start: new UntypedFormControl(Moment()),
      end: new UntypedFormControl(p)
    });
    this.startDt = p;
    this.endDt = Moment();
  }

  ngOnInit(): void {
  }

  onDateChange(event: any): void {
    let p = Moment(event.value);
    p = p.add(-1, 'months');
    this.startDt = p;
    this.endDt = event.value;
  }
}

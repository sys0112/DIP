import {Injectable} from "@angular/core";
import {ChartDayConditionData} from "../../../../../interface/chart.interface";

@Injectable({
  providedIn: 'root'
})
export class ChartConditionService {

  constructor() { }

  getSeasonData(season: string, startYear: string) {
    if( season.indexOf('봄') !=  -1) // 3 4 5
      return { startYear: startYear, endYear: startYear, startMonth: '03', endMonth: '05' }
    else if( season.indexOf('여름') !=  -1) // 6 7 8
      return { startYear: startYear, endYear: startYear, startMonth: '06', endMonth: '08' }
    else if( season.indexOf('가을') !=  -1) // 9 10 11
      return { startYear: startYear, endYear: startYear, startMonth: '09', endMonth: '11' }
    else {// 12 1+ 2+
      let endYear = (parseInt(startYear) + 1).toString()
      return {startYear: startYear, endYear: endYear, startMonth: '12', endMonth: '02'}
    }
  }

  getPastSeasonCondition(season: string, year: string) {
    let { startYear, endYear, startMonth, endMonth } = this.getSeasonData(season, year);
    let endDay = (new Date(parseInt(endYear), parseInt(endMonth), 0)).getDate();
    return new ChartDayConditionData(startYear, endYear, startMonth, endMonth, '01', endDay.toString());
  }

  getPastYearCondition(startYear: string, endYear: string) {
    let [startMonth, endMonth] = ['01', '12']
    let endDay = (new Date(parseInt(endYear), 11, 0)).getDate(); // 11이 12월
    return new ChartDayConditionData(startYear, endYear, startMonth, endMonth, '01', endDay.toString());
  }

  getPastMonthCondition(startYear: string, endYear: string, startMonth: string, endMonth: string) {
    let endDay = (new Date(parseInt(endYear),  parseInt(endMonth) - 1, 0)).getDate(); // 11이 12월
    return new ChartDayConditionData(startYear, endYear, startMonth, endMonth, '01', endDay.toString());
  }

  getPastDayCondition(startYear: string, endYear: string, startMonth: string, endMonth: string, startDay: string, endDay: string) {
    return new ChartDayConditionData(startYear, endYear, startMonth, endMonth, startDay, endDay);
  }
}

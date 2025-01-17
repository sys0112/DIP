export interface ChartDayData {
  tm : string,     /* 시간(날짜)  */
  avgta : number,  /* 평균 기온 */
  avgts : number,  /* 평균 지면온도 */
  minta : number,  /* 최저 기온 */
  maxta : number,  /* 최고 기온 */
  avgws : number,  /* 평균 풍속 */
  maxwd : number,  /* 최다 풍향 */
  avgrhm : number, /* 평균 상대습도 */
  avgpa : number,  /* 평균 현지기압 */
  sumrn : number,  /* 일 강수량 */
  sumgsr : number, /* 합계 일사량 */
  avgtca : number  /* 평균 전운량 */
}

export interface ChartHourData {
  dsnw :string,
  hm : string,
  pa : number,
  rn : number,
  rnum : number,
  stnid : number,
  stnnm : string,
  ta : number,
  tm : string,
  ts : number,
  ws : number,
}

export class ChartDayConditionData {
  startYear: string = '';
  endYear: string = '';
  startMonth: string = '';
  endMonth: string = '';
  startDay: string = '';
  endDay: string = '';
  dataType: string = 'day';

  constructor(
    startYear: string,
    endYear: string,
    startMonth: string,
    endMonth: string,
    startDay: string,
    endDay: string,
  ) {
    this.startYear  = startYear;
    this.endYear  = endYear;
    this.startMonth  = startMonth;
    this.endMonth  = endMonth;
    this.startDay  = startDay;
    this.endDay  = endDay;
    console.log(this.getStartTime(), this.getEndTime());
  }

  getStartTime() {
    return `${this.startYear}-${this.startMonth}-${this.startDay}`;
  }

  getEndTime() {
    return `${this.endYear}-${this.endMonth}-${this.endDay}`;
  }
}

export class ChartHourConditionData extends ChartDayConditionData {

  startTime: string = '00:00';
  endTime: string = '23:59';
  override dataType: string = 'hour';

  super(
    startYear: string,
    endYear: string,
    startMonth: string,
    endMonth: string,
    startDay: string,
    endDay: string,
  ) {
    super.startYear  = startYear;
    super.endYear  = endYear;
    super.startMonth  = startMonth;
    super.endMonth  = endMonth;
    super.startDay  = startDay;
    super.endDay  = endDay;
    console.log(this.getStartTime(), this.getEndTime(), 'child');
  }

  override getStartTime() {
    return `${this.startYear}-${this.startMonth}-${this.startDay} ${this.startTime}`;
  }

  override getEndTime() {
    return `${this.endYear}-${this.endMonth}-${this.endDay} ${this.endTime}`;
  }
}
